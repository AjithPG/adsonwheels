"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

const contactSchema = Yup.object({
    fullName: Yup.string().min(2, "Name must be at least 2 characters").required("Full name is required"),
    email: Yup.string().email("Please enter a valid email address").required("Email is required"),
    phone: Yup.string()
        .matches(/^[0-9+\-\s()]{7,15}$/, "Please enter a valid phone number")
        .optional(),
    company: Yup.string().optional(),
    userType: Yup.string()
        .oneOf(["driver", "advertiser", "other"], "Please select an option")
        .required("Please tell us who you are"),
    subject: Yup.string().min(5, "Subject must be at least 5 characters").required("Subject is required"),
    message: Yup.string()
        .min(20, "Message must be at least 20 characters")
        .max(1000, "Message cannot exceed 1000 characters")
        .required("Message is required"),
});

export default function ContactForm() {
    const formik = useFormik({
        initialValues: {
            fullName: "",
            email: "",
            phone: "",
            company: "",
            userType: "",
            subject: "",
            message: "",
        },
        validationSchema: contactSchema,
        onSubmit: async (values, { setSubmitting, setStatus, resetForm }) => {
            try {
                setSubmitting(true);
                // Simulated API call delay
                await new Promise((resolve) => setTimeout(resolve, 1500));
                setStatus({ success: true });
                resetForm();
            } catch (error) {
                setStatus({ success: false, error: "Something went wrong. Please try again." });
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 w-full"
        >
            {formik.status?.success ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center gap-4"
                    role="alert"
                >
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center align-middle mb-2">
                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 font-poppins">Message Sent!</h3>
                    <p className="text-gray-500 text-base max-w-[280px]">
                        Thanks for reaching out. Our team will get back to you within 24–48 hours.
                    </p>
                    <button
                        type="button"
                        onClick={() => formik.setStatus(null)}
                        className="mt-4 text-blue-600 text-sm font-semibold hover:text-blue-700 hover:underline transition-all"
                    >
                        Send another message
                    </button>
                </motion.div>
            ) : (
                <>
                    <div className="mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 font-poppins mb-2">Send Us a Message</h2>
                        <p className="text-gray-500">We&apos;ll get back to you within 24–48 hours.</p>
                    </div>

                    {formik.status?.error && (
                        <motion.div
                            initial={{ x: -10 }}
                            animate={{ x: [-8, 8, -8, 8, -4, 4, 0] }}
                            transition={{ duration: 0.4 }}
                            className="mb-8 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600 flex items-center gap-2" role="alert"
                        >
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <span>{formik.status.error}</span>
                        </motion.div>
                    )}

                    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6" noValidate>

                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Full Name */}
                            <div className="flex flex-col gap-1.5 flex-1">
                                <label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                                    Full Name <span className="text-red-500" aria-hidden="true">*</span>
                                </label>
                                <input
                                    id="fullName"
                                    type="text"
                                    placeholder="Enter Your Name"
                                    aria-required="true"
                                    aria-invalid={formik.touched.fullName && Boolean(formik.errors.fullName)}
                                    aria-describedby={formik.touched.fullName && formik.errors.fullName ? "fullName-error" : undefined}
                                    {...formik.getFieldProps("fullName")}
                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${formik.touched.fullName && formik.errors.fullName
                                        ? "border-red-400 bg-red-50/50 text-red-900 placeholder-red-300"
                                        : formik.touched.fullName && !formik.errors.fullName
                                            ? "border-green-400 bg-white"
                                            : "border-gray-200 bg-white"
                                        }`}
                                />
                                {formik.touched.fullName && formik.errors.fullName && (
                                    <p id="fullName-error" className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                        <AlertCircle className="w-3.5 h-3.5" /> {formik.errors.fullName}
                                    </p>
                                )}
                            </div>

                            {/* Email Address */}
                            <div className="flex flex-col gap-1.5 flex-1">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                                    Email Address <span className="text-red-500" aria-hidden="true">*</span>
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your Email"
                                    aria-required="true"
                                    aria-invalid={formik.touched.email && Boolean(formik.errors.email)}
                                    aria-describedby={formik.touched.email && formik.errors.email ? "email-error" : undefined}
                                    {...formik.getFieldProps("email")}
                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${formik.touched.email && formik.errors.email
                                        ? "border-red-400 bg-red-50/50 text-red-900 placeholder-red-300"
                                        : formik.touched.email && !formik.errors.email
                                            ? "border-green-400 bg-white"
                                            : "border-gray-200 bg-white"
                                        }`}
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <p id="email-error" className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                        <AlertCircle className="w-3.5 h-3.5" /> {formik.errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Phone Number */}
                            <div className="flex flex-col gap-1.5 flex-1">
                                <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                                    Phone Number
                                </label>
                                <input
                                    id="phone"
                                    type="tel"
                                    placeholder="+91 000 000 0000"
                                    aria-invalid={formik.touched.phone && Boolean(formik.errors.phone)}
                                    aria-describedby={formik.touched.phone && formik.errors.phone ? "phone-error" : undefined}
                                    {...formik.getFieldProps("phone")}
                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${formik.touched.phone && formik.errors.phone
                                        ? "border-red-400 bg-red-50/50 text-red-900 placeholder-red-300"
                                        : formik.touched.phone && !formik.errors.phone && formik.values.phone
                                            ? "border-green-400 bg-white"
                                            : "border-gray-200 bg-white"
                                        }`}
                                />
                                {formik.touched.phone && formik.errors.phone && (
                                    <p id="phone-error" className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                        <AlertCircle className="w-3.5 h-3.5" /> {formik.errors.phone}
                                    </p>
                                )}
                            </div>

                            {/* Company Name */}
                            <div className="flex flex-col gap-1.5 flex-1">
                                <label htmlFor="company" className="text-sm font-medium text-gray-700">
                                    Company Name
                                </label>
                                <input
                                    id="company"
                                    type="text"
                                    placeholder="Your Company Name"
                                    {...formik.getFieldProps("company")}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* I am a... (Radio Group) */}
                        <div className="flex flex-col gap-2">
                            <label id="userType-label" className="text-sm font-medium text-gray-700 mb-1">
                                I am a... <span className="text-red-500" aria-hidden="true">*</span>
                            </label>
                            <div
                                className="flex flex-wrap gap-x-6 gap-y-3"
                                role="radiogroup"
                                aria-labelledby="userType-label"
                            >
                                {["Driver", "Advertiser", "Other"].map((type) => {
                                    const val = type.toLowerCase();
                                    return (
                                        <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="userType"
                                                    value={val}
                                                    checked={formik.values.userType === val}
                                                    onChange={formik.handleChange}
                                                    className="peer appearance-none w-5 h-5 rounded-full border border-gray-300 checked:border-blue-600 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 transition"
                                                    aria-required="true"
                                                />
                                                <div className="absolute w-2.5 h-2.5 rounded-full bg-blue-600 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"></div>
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900 transition-colors">{type}</span>
                                        </label>
                                    );
                                })}
                            </div>
                            {formik.touched.userType && formik.errors.userType && (
                                <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                    <AlertCircle className="w-3.5 h-3.5" /> {formik.errors.userType}
                                </p>
                            )}
                        </div>

                        {/* Subject */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                                Subject <span className="text-red-500" aria-hidden="true">*</span>
                            </label>
                            <input
                                id="subject"
                                type="text"
                                placeholder="How can we help you?"
                                aria-required="true"
                                aria-invalid={formik.touched.subject && Boolean(formik.errors.subject)}
                                aria-describedby={formik.touched.subject && formik.errors.subject ? "subject-error" : undefined}
                                {...formik.getFieldProps("subject")}
                                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${formik.touched.subject && formik.errors.subject
                                    ? "border-red-400 bg-red-50/50 text-red-900 placeholder-red-300"
                                    : formik.touched.subject && !formik.errors.subject
                                        ? "border-green-400 bg-white"
                                        : "border-gray-200 bg-white"
                                    }`}
                            />
                            {formik.touched.subject && formik.errors.subject && (
                                <p id="subject-error" className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                    <AlertCircle className="w-3.5 h-3.5" /> {formik.errors.subject}
                                </p>
                            )}
                        </div>

                        {/* Message */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="message" className="text-sm font-medium text-gray-700">
                                Message <span className="text-red-500" aria-hidden="true">*</span>
                            </label>
                            <div className="relative">
                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Provide any details that will help us assist you..."
                                    aria-required="true"
                                    aria-invalid={formik.touched.message && Boolean(formik.errors.message)}
                                    aria-describedby={formik.touched.message && formik.errors.message ? "message-error" : undefined}
                                    {...formik.getFieldProps("message")}
                                    className={`w-full rounded-xl border resize-y px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${formik.touched.message && formik.errors.message
                                        ? "border-red-400 bg-red-50/50 text-red-900 placeholder-red-300"
                                        : formik.touched.message && !formik.errors.message
                                            ? "border-green-400 bg-white"
                                            : "border-gray-200 bg-white"
                                        }`}
                                />

                                {/* Character counter */}
                                <span
                                    className={`absolute bottom-3 right-4 text-xs font-medium ${formik.values.message.length > 1000 ? "text-red-500" : "text-gray-400"
                                        }`}
                                >
                                    {formik.values.message.length}/1000
                                </span>
                            </div>

                            {formik.touched.message && formik.errors.message && (
                                <p id="message-error" className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {formik.errors.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={formik.isSubmitting}
                            aria-busy={formik.isSubmitting}
                            className="mt-8 flex items-center justify-center gap-2 bg-linear-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-blue-500/20 text-base"
                        >
                            {formik.isSubmitting ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" /> Sending Message...
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4 ml-[-8px]" /> Send Message
                                </>
                            )}
                        </button>

                    </form>
                </>
            )}
        </motion.div>
    );
}
