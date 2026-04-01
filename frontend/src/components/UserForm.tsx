"use client";

import { useFormSubmit } from "@/hooks/useFormSubmit";

function Spinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-on-primary"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export default function UserForm() {
  const {
    formData,
    status,
    serverError,
    updateField,
    getFieldError,
    handleSubmit,
    reset,
  } = useFormSubmit();

  if (status === "success") {
    return (
      <div className="w-full max-w-md relative z-20">
        <div className="glass-card p-8 md:p-10 rounded-3xl shadow-[0_40px_60px_-15px_rgba(26,28,26,0.04)] text-center">
          <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-on-primary-container text-3xl">
              check_circle
            </span>
          </div>
          <h3 className="font-headline font-bold text-2xl text-on-surface mb-2">
            Thank you!
          </h3>
          <p className="text-on-surface-variant mb-8">
            Your details have been submitted successfully. Let&apos;s make
            today count.
          </p>
          <button
            type="button"
            onClick={reset}
            className="text-primary font-headline font-semibold hover:underline"
          >
            Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md relative z-20 group">
      <div className="glass-card p-8 md:p-10 rounded-3xl shadow-[0_40px_60px_-15px_rgba(26,28,26,0.04)] transition-all duration-700 group-hover:translate-y-[-8px]">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <div className="relative floating-label-input">
            <input
              id="name"
              type="text"
              placeholder=" "
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary transition-all peer font-body text-on-surface outline-none"
            />
            <label
              htmlFor="name"
              className="absolute left-0 top-3 text-on-surface-variant/60 transition-all pointer-events-none origin-left font-label"
            >
              Name
            </label>
            {getFieldError("name") && (
              <p className="text-error text-xs mt-1 font-label">
                {getFieldError("name")}
              </p>
            )}
          </div>

          <div className="relative floating-label-input">
            <input
              id="email"
              type="email"
              placeholder=" "
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary transition-all peer font-body text-on-surface outline-none"
            />
            <label
              htmlFor="email"
              className="absolute left-0 top-3 text-on-surface-variant/60 transition-all pointer-events-none origin-left font-label"
            >
              Email Address
            </label>
            {getFieldError("email") && (
              <p className="text-error text-xs mt-1 font-label">
                {getFieldError("email")}
              </p>
            )}
          </div>

          <div className="relative floating-label-input">
            <input
              id="phone"
              type="tel"
              placeholder=" "
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary transition-all peer font-body text-on-surface outline-none"
            />
            <label
              htmlFor="phone"
              className="absolute left-0 top-3 text-on-surface-variant/60 transition-all pointer-events-none origin-left font-label"
            >
              Phone Number
            </label>
            {getFieldError("phone") && (
              <p className="text-error text-xs mt-1 font-label">
                {getFieldError("phone")}
              </p>
            )}
          </div>

          {serverError && (
            <p className="text-error text-sm text-center font-label">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="group/btn relative w-full bg-primary text-on-primary py-5 rounded-full font-headline font-bold text-lg overflow-hidden transition-all active:scale-[0.98] shadow-lg shadow-primary/10 hover:shadow-primary/25 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {status === "submitting" ? (
                <>
                  <Spinner />
                  Submitting...
                </>
              ) : (
                <>
                  Start My Day
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-container to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity" />
          </button>
        </form>
      </div>

      <div className="absolute -bottom-16 -right-16 -z-10 opacity-20 group-hover:opacity-30 transition-opacity duration-700 md:block hidden">
        <img
          alt="Warm sunlight symbolizing unity"
          className="w-48 h-48 object-cover rounded-full"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU0uOyBKhK8D-JIFNdE1_qz2nq60WQjJiIIkePd_rsaTkVygCX10LJoDDD0hkZ2hTrSy0ruMYe2DLV0Mo1w5-YORj0K0tm9rvbYVwYQCA0-6JOQRroI6XEdEE9m_xaH-I_PS7Fjgh0sF-KT1MJ8q4hZxoytPNMc2VZgm_g9dzMTRkAYy8KXW3pFCHReOF5L6VQllLHFLsCW9uzoKaJ2Yy460-Owp7atYfz8TwLO5V11dCs9zTcRyPK3OP_zZS3UOmmUPOfmSzDCNA6"
        />
      </div>
    </div>
  );
}
