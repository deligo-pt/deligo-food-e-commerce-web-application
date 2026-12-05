/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useRef } from "react";
import { AlertTriangle, KeyRound, Pencil, User, X } from "lucide-react";
import { apiClient, getApiErrorMessage } from "@/lib/apiClient";
import Image from "next/image";
import { isOptimizableImageHost } from "@/lib/imageHosts";
import EditProfileFormSkeleton from "./EditProfileFormSkeleton";
import { useTranslation } from "@/hooks/useTranslation";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import {
  useProfile,
  useInvalidateProfile,
  usePatchProfileCache,
} from "@/hooks/queries/useProfile";
import { normalizePortugueseNumber } from "@/lib/phone";
import PhoneNumberField from "@/components/shared/PhoneNumberField";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import OtpInput from "@/components/auth/OtpInput";
import {
  EMAIL_OTP_LENGTH,
  MOBILE_OTP_LENGTH,
  VERIFIED_HOLD_MS,
  VERIFIED_HOLD_REDUCED_MS,
} from "@/lib/otp";
import { otpErrorToast } from "@/lib/otpErrorToast";

interface ProfileData {
  userId: string;
  name: { firstName: string; lastName: string };
  email: string;
  contactNumber?: string;
  NIF?: string;
  profilePhoto?: string;
}

export default function EditProfileFormPage() {
  const { t } = useTranslation();
  // Shared, cached profile — populates instantly if loaded elsewhere (Navbar, etc.).
  const { data: profile, isLoading: loading, error: profileError } =
    useProfile<ProfileData>();
  const invalidateProfile = useInvalidateProfile();
  const patchProfileCache = usePatchProfileCache();
  const [submitting, setSubmitting] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [nif, setNif] = useState("");
  // What the saveable fields held when the form was seeded or last saved.
  // "Save Changes" is only offered when the form differs from it.
  const [saved, setSaved] = useState({ firstName: "", lastName: "", nif: "" });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // OTP states
  const [originalEmail, setOriginalEmail] = useState("");
  const [originalMobile, setOriginalMobile] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [mobileOtp, setMobileOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
  const [sendingMobileOtp, setSendingMobileOtp] = useState(false);
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [verifyingMobile, setVerifyingMobile] = useState(false);
  // The server accepted the new number's code: the tiles play the same
  // verified moment as the login page, then the row closes.
  const [mobileOtpVerified, setMobileOtpVerified] = useState(false);

  // Helper: Upload image and return URL
  const uploadProfilePhoto = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("files", file);

    const response = await apiClient.post("/uploads", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    if (!response.data?.success || !response.data?.data?.length) {
      throw new Error("Upload response missing image URL");
    }

    return response.data.data[0];
  };

  /**
   * Mirror of the server's copy. Drives no input — only `userId` for the save
   * and `profilePhoto` for the "remove the picture I just picked" fallback — so
   * it tracks the cache live and there is nothing here to clobber.
   */
  useEffect(() => {
    if (!profile) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfileData(profile);
  }, [profile]);

  /**
   * Seed the editable fields — **once**.
   *
   * 🔴 This used to run on every change to the cached profile, which made the
   * form a live mirror of the server instead of something the customer owns:
   * any refetch overwrote whatever was on screen. It bit hardest while
   * verifying a phone number, because that is the one point where somebody sits
   * on this form for minutes waiting for an SMS, and because the verification
   * itself rewrites the profile — so the very next refetch handed back a new
   * object and the effect fired.
   *
   * What vanished was usually the name, and usually for an email-login account:
   * nothing in the sign-up flow collects a name (`LoginPage` asks for an email
   * or a number, the code, and an optional referral code), so those accounts
   * hold `name.firstName === ""` and the overwrite wrote an empty string over
   * the name that had just been typed. Google accounts get a name from the
   * provider, so the same overwrite wrote the same value back and nobody
   * noticed. A typed-but-unverified number was discarded the same way.
   *
   * Refetches are not rare, either: the profile goes stale after a minute, the
   * navbar's address picker invalidates it outright, and so does saving this
   * very form.
   *
   * Seeding once instead means the server decides what the form starts with and
   * the customer decides everything after that. Nothing needs to re-seed it —
   * after a save the local state *is* what was just sent, and after a
   * verification the handler below has already set the canonical value — so
   * this deliberately has no re-hydration trigger. Unmounting resets the ref,
   * so leaving and coming back seeds afresh.
   */
  const hydratedRef = useRef(false);
  useEffect(() => {
    if (!profile || hydratedRef.current) return;
    hydratedRef.current = true;
    const d = profile;
    setFirstName(d.name?.firstName || "");
    setLastName(d.name?.lastName || "");
    setEmail(d.email || "");
    setOriginalEmail(d.email || "");
    setMobileNumber(d.contactNumber || "");
    setOriginalMobile(d.contactNumber || "");
    setNif(d.NIF || "");
    setSaved({
      firstName: d.name?.firstName || "",
      lastName: d.name?.lastName || "",
      nif: d.NIF || "",
    });
    setImagePreview(d.profilePhoto || "");
  }, [profile]);

  // Surface a load failure once (mirrors the old fetch's catch).
  useEffect(() => {
    if (profileError) {
      toast.error(getApiErrorMessage(profileError, t("failedToLoadProfile")));
    }
  }, [profileError, t]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImagePreview(profileData?.profilePhoto || "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Send OTP for email
  const handleSendEmailOtp = async () => {
    if (!email || email === originalEmail) {
      toast.error(t("enterNewEmailToUpdate"));
      return;
    }
    setSendingEmailOtp(true);
    try {
      await apiClient.patch("/profile/send-otp", { email });
      setEmailOtpSent(true);
      toast.success(t("otpSentToNewEmail"));
    } catch (err) {
      toast.error(otpErrorToast(err, t, "Failed to send OTP"));
    } finally {
      setSendingEmailOtp(false);
    }
  };

  // Verify OTP and update email
  const handleVerifyEmailOtp = async () => {
    // Six digits (since 14 Nov 2026): a shorter code is not sent.
    if (emailOtp.length < EMAIL_OTP_LENGTH) {
      toast.error(t("pleaseEnterOtp"));
      return;
    }
    setVerifyingEmail(true);
    try {
      await apiClient.patch("/profile/update-email-or-contact-number", {
        otp: emailOtp,
        type: "email",
      });
      setOriginalEmail(email);
      setEmailOtpSent(false);
      setEmailOtp("");
      toast.success(t("emailUpdatedSuccessfully"));
      // The address really did change on the server, so everything reading the
      // shared profile — navbar, profile page — should stop showing the old
      // one. Safe only because the seed above runs once: this refetch no longer
      // reaches back into the form.
      await invalidateProfile();
    } catch (err) {
      toast.error(otpErrorToast(err, t, "Failed to verify OTP"));
    } finally {
      setVerifyingEmail(false);
    }
  };

  // Send OTP for mobile
  const handleSendMobileOtp = async () => {
    if (!mobileNumber || mobileNumber === originalMobile) {
      toast.error(t("enterNewMobileToUpdate"));
      return;
    }
    // The API takes Portuguese numbers only, and rejects the spacing they are
    // normally written with — `920 136 680` fails for the spaces alone. Sending
    // the canonical form means a customer's own way of writing their number is
    // not a validation error.
    const contactNumber = normalizePortugueseNumber(mobileNumber);
    if (!contactNumber) {
      toast.error(t("invalidPortugueseNumber"));
      return;
    }
    setSendingMobileOtp(true);
    try {
      await apiClient.patch("/profile/send-otp", { contactNumber });
      setMobileOtpSent(true);
      toast.success(t("otpSentToNewMobile"));
    } catch (err) {
      toast.error(otpErrorToast(err, t, "Failed to send OTP"));
    } finally {
      setSendingMobileOtp(false);
    }
  };

  // Verify OTP and update mobile
  const handleVerifyMobileOtp = async () => {
    // The SMS code is six digits (6 Oct 2026), so a shorter one is not sent.
    if (mobileOtp.length < MOBILE_OTP_LENGTH) {
      toast.error(t("pleaseEnterOtp"));
      return;
    }
    setVerifyingMobile(true);
    try {
      await apiClient.patch("/profile/update-email-or-contact-number", {
        otp: mobileOtp,
        type: "mobile",
      });
      // The canonical form, matching what was verified — so the "not saved yet"
      // hint clears even though the customer typed it with spaces.
      setMobileNumber(normalizePortugueseNumber(mobileNumber) ?? mobileNumber);
      setOriginalMobile(normalizePortugueseNumber(mobileNumber) ?? mobileNumber);
      toast.success(t("mobileUpdatedSuccessfully"));
      // Play the verified moment, then close the code row: the animation's
      // length and no more, or just long enough to read with reduced motion.
      setMobileOtpVerified(true);
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(
        () => {
          setMobileOtpSent(false);
          setMobileOtp("");
          setMobileOtpVerified(false);
        },
        reduced ? VERIFIED_HOLD_REDUCED_MS : VERIFIED_HOLD_MS,
      );
      // Same as the email above — the navbar and profile page are showing a
      // number that is no longer the customer's.
      await invalidateProfile();
    } catch (err) {
      toast.error(otpErrorToast(err, t, "Failed to verify OTP"));
    } finally {
      setVerifyingMobile(false);
    }
  };

  /**
   * Enter inside an OTP box verifies that code.
   *
   * Both boxes sit inside the form, which has a submit button, so Enter used to
   * trigger implicit submission — Save Changes — at the exact moment the
   * customer had just finished typing a code and meant the button beside it.
   */
  const handleOtpKeyDown =
    (verify: () => void) => (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      verify();
    };

  /**
   * A typed-but-unverified change to the email or the phone.
   *
   * 🔴 Neither field is part of the save. `PATCH /customers/:userId` rejects
   * both outright — "Unrecognized key(s) in object: 'contactNumber'" — because
   * they can only change through the OTP flow beside them. So a customer who
   * types a new number and presses Save used to get "Profile updated
   * successfully!" while the number went nowhere. These drive an inline warning
   * and an honest toast; they do not block the save, because the name, NIF and
   * photo in the same form are perfectly saveable.
   */
  const emailUnverified = email.trim() !== "" && email !== originalEmail;

  /**
   * Something the save would actually send is different. Email and phone are
   * left out on purpose — they change through their own OTP buttons, never
   * through this one (see above). Edges are trimmed, as the save trims them,
   * so a stray space is not a change.
   */
  const hasChanges =
    selectedFile !== null ||
    firstName.trim() !== saved.firstName.trim() ||
    lastName.trim() !== saved.lastName.trim() ||
    nif.trim() !== saved.nif.trim();
  const mobileUnverified =
    mobileNumber.trim() !== "" && mobileNumber !== originalMobile;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileData?.userId) {
      toast.error(t("userIdNotFound"));
      return;
    }
    // The label has always said "First Name *" and nothing ever enforced it.
    // Worth enforcing here in particular: sign-up never asks for a name, so
    // these accounts arrive with an empty one and this is the screen where it
    // gets filled in.
    if (!firstName.trim()) {
      toast.error(t("firstNameRequired"));
      return;
    }

    setSubmitting(true);

    try {
      let uploadedPhotoUrl: string | undefined = undefined;

      if (selectedFile) {
        setImageUploading(true);
        try {
          uploadedPhotoUrl = await uploadProfilePhoto(selectedFile);
          // Start fetching it now, while the save is still in flight, so the
          // navbar has it cached by the time it switches over.
          new window.Image().src = uploadedPhotoUrl;
        } catch (uploadErr) {
          toast.error(getApiErrorMessage(uploadErr, "Failed to upload profile photo"));
          setSubmitting(false);
          setImageUploading(false);
          return;
        } finally {
          setImageUploading(false);
        }
      }

      const payload: any = {};

      // Both halves of the name every time, and the NIF whatever its value.
      // Omitting a field when it is empty made it unclearable: emptying the
      // last name sent nothing at all, the save reported success, and the old
      // surname was still there on reload. `PATCH /customers/:userId` merges
      // what it is given and takes `""` happily, so sending the emptied field
      // is what actually clears it.
      payload.name = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      };
      payload.NIF = nif.trim();
      if (uploadedPhotoUrl) payload.profilePhoto = uploadedPhotoUrl;

      await apiClient.patch(`/customers/${profileData.userId}`, payload);

      // The navbar first. It used to hear about a new photo only after the
      // refetch below came back, about a second later. Writing the saved
      // fields into the shared cache updates it — and every other reader — now.
      patchProfileCache({
        name: payload.name,
        NIF: payload.NIF,
        ...(uploadedPhotoUrl ? { profilePhoto: uploadedPhotoUrl } : {}),
      });
      setSaved({
        firstName: payload.name.firstName,
        lastName: payload.name.lastName,
        nif: payload.NIF,
      });

      // Not a plain success when something on screen was not saved. The rest of
      // the form did go; saying so and naming what did not is the difference
      // between a confusing screen and an actionable one.
      if (emailUnverified || mobileUnverified) {
        toast.warning(t("profileSavedContactNotVerified"));
      } else {
        toast.success(t("profileUpdatedSuccessfully"));
      }
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      // Swap the local blob preview for the stored URL. The seed effect no
      // longer does this on the way back, and the blob dies with the page.
      if (uploadedPhotoUrl) setImagePreview(uploadedPhotoUrl);

      // Notify Navbar's photo state instantly (it keeps a local copy).
      const newPhoto = uploadedPhotoUrl ?? profileData.profilePhoto ?? null;
      window.dispatchEvent(
        new CustomEvent("profilePhotoUpdated", {
          detail: { profilePhoto: newPhoto },
        })
      );

      // Then bring back the server's full copy for every other consumer. Not
      // awaited: the cache already holds what was saved, so nothing on screen
      // is waiting for it. This form seeds once and is unaffected.
      void invalidateProfile();
    } catch (err) {
      console.error("Update error:", err);
      toast.error(getApiErrorMessage(err, "Failed to update profile"));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <EditProfileFormSkeleton />;
  }

  /* Phase 12. The skeleton above is swapped out in a single frame;
     `motion-fade` is that same swap over 300ms. Opacity only, once, and
     it opts out under prefers-reduced-motion with the rest of the set. */
  return (
    <section className="motion-fade bg-[#f8f9fa] dark:bg-neutral-950 py-8 text-gray-900 dark:text-neutral-100 transition-colors duration-200">
      <div className="mx-auto max-w-250 px-4">
        <Breadcrumbs
          label={t("breadcrumb")}
          className="text-sm"
          items={[
            { label: t("home"), href: "/" },
            { label: t("settings"), href: "/profile" },
            { label: t("editProfile") },
          ]}
        />

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex flex-col items-center border-b border-neutral-200/50 dark:border-neutral-800 bg-linear-to-b from-neutral-50 dark:from-neutral-800/10 to-transparent py-8">
            <div className="relative">
              <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white dark:border-neutral-800 shadow-lg flex items-center justify-center bg-primary/5 dark:bg-pink-950/30">
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Profile"
                    className="h-full w-full object-cover"
                    width={128}
                    height={128}
                    // Two sources, both of which must skip the optimizer: an
                    // uploaded photo on Deligo's own storage, which the
                    // optimizer cannot fetch (see `OPTIMIZER_BYPASS_HOSTS`), and
                    // the `blob:` URL shown while a newly picked file is still
                    // local to the browser.
                    unoptimized={!isOptimizableImageHost(imagePreview)}
                  />
                ) : (
                  <User className="h-16 w-16 text-primary dark:text-pink-400" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 cursor-pointer rounded-full border-2 border-white dark:border-neutral-800 bg-primary dark:bg-pink-600 p-2 text-white shadow-lg">
                <Pencil size={18} />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                />
              </label>
              {selectedFile && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="focus-ring absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white shadow-md"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <h1 className="text-2xl font-bold mt-4 text-gray-900 dark:text-neutral-50">{t("editProfile")}</h1>
            <p className="text-sm text-[#5a4044] dark:text-neutral-400">{t("manageAccountInfo")}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 p-8 md:p-12 bg-card">
            {/* Basic Information */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-neutral-50">{t("basicInformation")}</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-muted-foreground dark:text-neutral-400">
                    {t("firstName")}{" "}
                    <span aria-hidden className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded border border-border bg-card px-4 py-3 outline-none text-gray-900 dark:text-neutral-100 focus:border-primary dark:focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-muted-foreground dark:text-neutral-400">
                    {t("lastName")} ({t("optional")})
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded border border-border bg-card px-4 py-3 outline-none text-gray-900 dark:text-neutral-100 focus:border-primary dark:focus:border-pink-500"
                  />
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {/* `min-w-0` on both cells (5 Dec 2026): a grid cell is as wide
                    as its content by default, so on a phone the email row
                    pushed the whole column — and the phone field under it —
                    past the screen, and the Verify button out of reach. */}
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-muted-foreground dark:text-neutral-400">
                    {t("emailAddress")}
                  </label>
                  {/* Like the phone row: on a phone the button goes under the
                      address instead of beside it. */}
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-w-0 flex-1 rounded border border-border bg-card px-4 py-3 outline-none text-gray-900 dark:text-neutral-100 focus:border-primary dark:focus:border-pink-500"
                    />
                    {!emailOtpSent ? (
                      <Button
                        type="button"
                        onClick={handleSendEmailOtp}
                        disabled={sendingEmailOtp || email === originalEmail}
                        className="whitespace-nowrap rounded"
                      >
                        {sendingEmailOtp ? t("sending") : t("sendOtp")}
                      </Button>
                    ) : null}
                  </div>
                  {/* The email code: six tiles on a row of their own, as for
                      the SMS code. It used to be a small free-text box that
                      took any length, so a 5-digit code could be sent. */}
                  {emailOtpSent ? (
                    <div
                      className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center"
                      onKeyDown={handleOtpKeyDown(handleVerifyEmailOtp)}
                    >
                      {/* `fit` + a size container, as at checkout: six tiles
                          shrink to a phone's width instead of spilling out. */}
                      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-card px-2 py-3 sm:px-4">
                        <KeyRound size={18} className="hidden shrink-0 text-muted-foreground sm:block dark:text-neutral-500" />
                        <div className="min-w-0 flex-1 [container-type:inline-size]">
                          <OtpInput
                            length={EMAIL_OTP_LENGTH}
                            fit
                            value={emailOtp}
                            onChange={setEmailOtp}
                            label={t("otp")}
                            disabled={verifyingEmail}
                          />
                        </div>
                      </div>
                      <Button
                        type="button"
                        onClick={handleVerifyEmailOtp}
                        disabled={verifyingEmail || emailOtp.length < EMAIL_OTP_LENGTH}
                        className="whitespace-nowrap rounded bg-green-600 text-white hover:bg-green-700"
                      >
                        {verifyingEmail ? t("verifying") : t("verify")}
                      </Button>
                    </div>
                  ) : null}
                  {emailUnverified && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                      <AlertTriangle aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {t("changeNotSavedUntilVerified")}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-muted-foreground dark:text-neutral-400">
                    {t("mobileNumber")}{" "}
                    <span aria-hidden className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    {/* Country and number apart, like the login page; the
                        value stays the full `+351…`, so the checks below and
                        `normalizePortugueseNumber` read it as before. On a
                        phone the button goes underneath: beside the picker it
                        left no room for the number. */}
                    <PhoneNumberField value={mobileNumber} onChange={setMobileNumber} />
                    {!mobileOtpSent ? (
                      <Button
                        type="button"
                        onClick={handleSendMobileOtp}
                        disabled={sendingMobileOtp || mobileNumber === originalMobile}
                        className="whitespace-nowrap rounded"
                      >
                        {sendingMobileOtp ? t("sending") : t("sendOtp")}
                      </Button>
                    ) : null}
                  </div>
                  {/* The SMS code: six tiles, the login page's own field, on a
                      row of its own because they don't fit beside the number. */}
                  {mobileOtpSent ? (
                    <div
                      className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center"
                      onKeyDown={handleOtpKeyDown(handleVerifyMobileOtp)}
                    >
                      {/* Fitted to a phone like the email code (5 Dec 2026). */}
                      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-card px-2 py-3 sm:px-4">
                        <KeyRound
                          size={18}
                          className={`hidden shrink-0 text-muted-foreground transition-opacity duration-200 sm:block dark:text-neutral-500 ${mobileOtpVerified ? "opacity-0" : ""}`}
                        />
                        <div className="min-w-0 flex-1 [container-type:inline-size]">
                          <OtpInput
                            length={MOBILE_OTP_LENGTH}
                            fit
                            value={mobileOtp}
                            onChange={setMobileOtp}
                            label={t("otp")}
                            disabled={verifyingMobile}
                            verified={mobileOtpVerified}
                          />
                        </div>
                      </div>
                      {!mobileOtpVerified ? (
                        <Button
                          type="button"
                          onClick={handleVerifyMobileOtp}
                          disabled={verifyingMobile || mobileOtp.length < MOBILE_OTP_LENGTH}
                          className="whitespace-nowrap rounded bg-green-600 text-white hover:bg-green-700"
                        >
                          {verifyingMobile ? t("verifying") : t("verify")}
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                  {mobileUnverified && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                      <AlertTriangle aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {t("changeNotSavedUntilVerified")}
                    </p>
                  )}
                </div>
              </div>
              <div className="max-w-md">
                <label className="mb-2 block text-sm font-medium text-muted-foreground dark:text-neutral-400">
                  {t("nifTaxId")}
                </label>
                <input
                  type="text"
                  // Digits only: anything else is dropped as it is typed or
                  // pasted, so "PT 123 456 789" lands as "123456789". No length
                  // cap — saved NIFs on the test server are not all 9 digits.
                  inputMode="numeric"
                  value={nif}
                  onChange={(e) => setNif(e.target.value.replace(/\D/g, ""))}
                  className="w-full rounded border border-border bg-card px-4 py-3 outline-none text-gray-900 dark:text-neutral-100 focus:border-primary dark:focus:border-pink-500"
                />
              </div>
            </section>

            <div className="flex flex-col justify-end gap-4 border-t border-neutral-200/50 dark:border-neutral-800 pt-8 sm:flex-row">
              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={() => window.history.back()}
                className="px-8 font-bold text-primary hover:bg-transparent hover:text-primary-hover dark:hover:bg-transparent dark:hover:text-pink-300"
              >
                {t("cancel")}
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={submitting || imageUploading || !hasChanges}
                className="rounded px-12 font-bold shadow-lg"
              >
                {imageUploading
                  ? t("uploadingImage")
                  : submitting
                    ? t("saving")
                    : t("saveChanges")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
