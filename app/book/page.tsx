"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, Clock, User, Phone, Mail, Sparkles, Loader2, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const trainingTypes = [
  { id: "weight", name: "Weight Training", price: 25, description: "Strength & muscle building" },
  { id: "cardio", name: "Cardio Focus", price: 20, description: "High intensity cardiovascular conditioning" },
  { id: "crossfit", name: "CrossFit Box", price: 30, description: "Functional high-power movements" },
  { id: "coaching", name: "Personal Coaching", price: 50, description: "1-on-1 customized instruction" },
];

const trainers = ["Alex Rivera", "Sarah Jenkins", "Michael Chang", "No Preference"];

const timeSlots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

function BookingForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedType, setSelectedType] = useState(trainingTypes[0]);
  const [selectedTrainer, setSelectedTrainer] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const initialTrainer = urlParams.get("trainer");
      if (initialTrainer && trainers.includes(initialTrainer)) {
        return initialTrainer;
      }
    }
    return trainers[0];
  });

  const trainerParam = searchParams ? searchParams.get("trainer") : null;

  // Pre-select trainer from query parameter dynamically if it changes
  useEffect(() => {
    if (trainerParam && trainers.includes(trainerParam)) {
      setSelectedTrainer(trainerParam);
    }
  }, [trainerParam]);
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [sessionsCount, setSessionsCount] = useState(1);

  // Custom Calendar State
  const [showCalendar, setShowCalendar] = useState(false);
  // Custom Trainer Dropdown State
  const [showTrainerDropdown, setShowTrainerDropdown] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.getMonth();
  });
  const [currentYear, setCurrentYear] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.getFullYear();
  });

  const monthsList = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];
  const weekdaysList = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y: number, m: number) => {
    const firstDay = new Date(y, m, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1; // 0 = Mon, 6 = Sun
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  const isPastDate = (day: number) => {
    const checkDate = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  const isSelectedDate = (day: number) => {
    const formatted = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return selectedDate === formatted;
  };

  const handleSelectDay = (day: number) => {
    const formatted = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(formatted);
    setShowCalendar(false);
  };

  const displayDate = selectedDate ? selectedDate.split("-").reverse().join(".") : "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Full Name is required";
    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API request delay (2s)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const totalPrice = selectedType.price * sessionsCount;

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-16">
      <Navbar />

      {/* 3D Unfolding Container */}
      <motion.div
        initial={{ opacity: 0, rotateX: -6, scaleY: 0.96, y: 24 }}
        animate={{ opacity: 1, rotateX: 0, scaleY: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "top center" }}
        className="max-w-full px-6 md:px-12 mt-6 md:mt-10"
      >
        {/* Top Dossier Bar with Return Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8 pb-4 brutalist-border-b border-black">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-white font-heading text-xs font-black tracking-wider text-black brutalist-border shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            RETURN TO HOME
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block font-heading text-[11px] font-black tracking-widest text-zinc-500 uppercase">
              DOSSIER // PRIMAL TRAINING SPOT
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue rounded font-heading text-xs font-black tracking-wider text-black brutalist-border">
              <Sparkles className="w-3.5 h-3.5 text-black animate-spin" />
              SPOT UNLOCKED
            </span>
          </div>
        </div>

        {/* Header Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 md:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-bg rounded-md font-heading text-xs font-black tracking-wider text-black brutalist-border mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
            RESERVE YOUR CLASS
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-tight uppercase">
            BOOK YOUR TRAINING SPOT
          </h1>
          <p className="font-sans text-base sm:text-lg text-zinc-600 max-w-2xl mt-2">
            Secure your slot with top-tier coaches and equipment. Customize your experience below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8 lg:gap-12 items-start">
          {/* Booking Form (Left) */}
          <form onSubmit={handleBookingSubmit} className="space-y-8">
            {/* Step 1: Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="space-y-4"
            >
              <h2 className="font-heading text-xl font-black tracking-tight uppercase flex items-center gap-2 pb-2 brutalist-border-b border-black">
                <span>01.</span> Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" htmlFor="name">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-400" />
                    <input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className={`w-full pl-10 pr-4 py-3 rounded-md bg-white brutalist-border focus:bg-brand-bg focus:outline-none font-sans text-sm ${
                        errors.name ? "border-red-500 ring-1 ring-red-500" : "border-black"
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs font-bold mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" htmlFor="email">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-400" />
                    <input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      className={`w-full pl-10 pr-4 py-3 rounded-md bg-white brutalist-border focus:bg-brand-bg focus:outline-none font-sans text-sm ${
                        errors.email ? "border-red-500 ring-1 ring-red-500" : "border-black"
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs font-bold mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" htmlFor="phone">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-400" />
                    <input
                      id="phone"
                      type="tel"
                      placeholder="(203) 555-5555"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      className={`w-full pl-10 pr-4 py-3 rounded-md bg-white brutalist-border focus:bg-brand-bg focus:outline-none font-sans text-sm ${
                        errors.phone ? "border-red-500 ring-1 ring-red-500" : "border-black"
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs font-bold mt-1">{errors.phone}</p>}
                </div>
              </div>
            </motion.div>

            {/* Step 2: Training Type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="space-y-4"
            >
              <h2 className="font-heading text-xl font-black tracking-tight uppercase flex items-center gap-2 pb-2 brutalist-border-b border-black">
                <span>02.</span> Select Training Program
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`p-5 rounded-md text-left brutalist-border transition-all flex flex-col justify-between ${
                      selectedType.id === type.id
                        ? "bg-brand-blue text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -translate-x-[2px] -translate-y-[2px]"
                        : "bg-brand-bg text-black hover:bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full mb-2">
                      <span className="font-heading text-base font-black uppercase tracking-tight">
                        {type.name}
                      </span>
                      <span className="font-heading text-sm font-extrabold bg-white px-2 py-0.5 rounded brutalist-border text-black">
                        ${type.price}/session
                      </span>
                    </div>
                    <span className="font-sans text-xs text-zinc-700 leading-tight">
                      {type.description}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Trainer & Dates */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="space-y-4"
            >
              <h2 className="font-heading text-xl font-black tracking-tight uppercase flex items-center gap-2 pb-2 brutalist-border-b border-black">
                <span>03.</span> Schedule & Coaching
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Trainer selection */}
                <div className="relative">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                    Select Coach
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowTrainerDropdown(!showTrainerDropdown);
                      setShowCalendar(false);
                    }}
                    className="w-full px-4 py-2.5 rounded-md bg-white brutalist-border border-black text-left font-sans text-sm cursor-pointer flex items-center justify-between h-[45px] hover:bg-brand-bg transition-colors"
                  >
                    <span className="font-heading font-black text-black">{selectedTrainer}</span>
                    <span className="text-zinc-600 text-xs">▼</span>
                  </button>

                  <AnimatePresence>
                    {showTrainerDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 bottom-[110%] w-full bg-white brutalist-border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-50 rounded-md overflow-hidden flex flex-col"
                      >
                        {trainers.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setSelectedTrainer(t);
                              setShowTrainerDropdown(false);
                            }}
                            className={`px-4 py-3 text-left font-heading text-xs font-black transition-colors border-b last:border-b-0 border-black ${
                              selectedTrainer === t
                                ? "bg-brand-blue text-black"
                                : "bg-white hover:bg-brand-bg text-black"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Date selection */}
                <div className="relative">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                    Select Date
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCalendar(!showCalendar);
                      setShowTrainerDropdown(false);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white brutalist-border border-black text-left font-sans text-sm cursor-pointer flex items-center justify-between h-[45px] hover:bg-brand-bg transition-colors"
                  >
                    <Calendar className="absolute left-3.5 top-9.5 h-4.5 w-4.5 text-zinc-600 pointer-events-none" />
                    <span className="font-heading font-black">{displayDate}</span>
                  </button>

                  <AnimatePresence>
                    {showCalendar && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 bottom-[110%] w-72 bg-white brutalist-border border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-50 rounded-md"
                      >
                        {/* Month Header */}
                        <div className="flex justify-between items-center pb-2 border-b border-black">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="px-2.5 py-1 brutalist-border border-black rounded text-[10px] font-black hover:bg-brand-bg transition-colors"
                          >
                            &larr;
                          </button>
                          <span className="font-heading text-xs font-black tracking-wider">
                            {monthsList[currentMonth]} {currentYear}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="px-2.5 py-1 brutalist-border border-black rounded text-[10px] font-black hover:bg-brand-bg transition-colors"
                          >
                            &rarr;
                          </button>
                        </div>

                        {/* Weekday Labels */}
                        <div className="grid grid-cols-7 gap-1 text-center mt-3">
                          {weekdaysList.map((d) => (
                            <span key={d} className="font-heading text-[10px] font-black text-zinc-500">
                              {d}
                            </span>
                          ))}
                        </div>

                        {/* Days Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center mt-2">
                          {/* Empty offset spaces */}
                          {Array.from({ length: getFirstDayOfMonth(currentYear, currentMonth) }).map((_, idx) => (
                            <div key={`empty-${idx}`} />
                          ))}

                          {/* Day buttons */}
                          {Array.from({ length: getDaysInMonth(currentYear, currentMonth) }).map((_, idx) => {
                            const day = idx + 1;
                            const isPast = isPastDate(day);
                            const isSelected = isSelectedDate(day);

                            return (
                              <button
                                key={`day-${day}`}
                                type="button"
                                disabled={isPast}
                                onClick={() => handleSelectDay(day)}
                                className={`py-1.5 text-xs font-heading font-black rounded brutalist-border border-black transition-colors ${
                                  isSelected
                                    ? "bg-brand-blue text-black"
                                    : isPast
                                      ? "opacity-25 cursor-not-allowed border-transparent text-zinc-400"
                                      : "hover:bg-brand-bg bg-white text-black"
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sessions Counter */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                    Number of Sessions
                  </label>
                  <div className="flex items-center rounded-md overflow-hidden brutalist-border border-black bg-white h-[45px]">
                    <button
                      type="button"
                      disabled={sessionsCount <= 1}
                      onClick={() => setSessionsCount(sessionsCount - 1)}
                      className="w-12 h-full flex items-center justify-center font-bold text-lg hover:bg-zinc-100 disabled:opacity-40 disabled:hover:bg-transparent border-r border-black"
                    >
                      –
                    </button>
                    <span className="flex-1 text-center font-heading text-sm font-black">
                      {sessionsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSessionsCount(sessionsCount + 1)}
                      className="w-12 h-full flex items-center justify-center font-bold text-lg hover:bg-zinc-100 border-l border-black"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 4: Time Slot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              className="space-y-4"
            >
              <h3 className="block text-xs font-bold uppercase tracking-wider mb-2">
                Available Time Slots
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-2 rounded-md font-heading text-xs font-black brutalist-border text-center transition-all ${
                      selectedTime === time
                        ? "bg-brand-blue text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5"
                        : "bg-white text-zinc-800 hover:bg-brand-bg"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </motion.div>
          </form>

          {/* Live Summary Card (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: 6 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top right" }}
            className="bg-brand-bg p-8 rounded-md brutalist-border border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] lg:sticky lg:top-24 relative overflow-hidden"
          >
            {/* Perforated ticket top badge */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-dashed border-black/30 font-heading text-[10px] font-black tracking-widest text-zinc-600 uppercase">
              <span>PRIMAL PASS #001</span>
              <span className="text-black bg-white px-2 py-0.5 rounded brutalist-border">OFFICIAL</span>
            </div>

            <h3 className="font-heading text-xl font-black tracking-tight text-black mb-6 uppercase pb-2 border-b border-black">
              BOOKING SUMMARY
            </h3>
            
            <div className="space-y-4 font-sans text-sm text-zinc-900 mb-8">
              <div className="flex justify-between items-start">
                <span className="text-zinc-500 uppercase text-xs font-extrabold">PROGRAM:</span>
                <span className="font-heading font-black text-right">{selectedType.name}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-zinc-500 uppercase text-xs font-extrabold">COACH:</span>
                <span className="font-heading font-black text-right">{selectedTrainer}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-zinc-500 uppercase text-xs font-extrabold">DATE:</span>
                <span className="font-heading font-black text-right">{selectedDate}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-zinc-500 uppercase text-xs font-extrabold">TIME SLOT:</span>
                <span className="font-heading font-black text-right">{selectedTime}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-zinc-500 uppercase text-xs font-extrabold">SESSIONS:</span>
                <span className="font-heading font-black text-right">{sessionsCount}</span>
              </div>

              <div className="h-[1px] bg-black my-6"></div>

              <div className="flex justify-between items-end">
                <span className="text-zinc-900 font-heading font-black uppercase text-sm">TOTAL PRICE</span>
                <span className="font-heading text-3xl font-black text-black">
                  ${totalPrice}
                </span>
              </div>
            </div>

            <button
              onClick={handleBookingSubmit}
              disabled={isSubmitting}
              className="w-full py-4 bg-brand-blue text-black font-heading text-sm font-extrabold tracking-widest brutalist-border border-black rounded-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] disabled:opacity-75 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  CONFIRMING...
                </>
              ) : (
                "CONFIRM BOOKING"
              )}
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Confirmation Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-md brutalist-border border-black p-8 sm:p-10 max-w-lg w-full shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-brand-blue brutalist-border border-black flex items-center justify-center mb-6">
                  <Check className="w-8 h-8 text-black stroke-[3px]" />
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mb-3">
                  BOOKING CONFIRMED!
                </h2>
                
                <p className="font-sans text-sm text-zinc-600 mb-6">
                  Thank you, <span className="font-bold text-black">{name}</span>! Your spot has been secured. A confirmation email has been sent to <span className="font-bold text-black">{email}</span>.
                </p>

                {/* Recaps details */}
                <div className="bg-brand-bg rounded-md brutalist-border border-black p-5 w-full text-left font-sans text-sm mb-8 space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 uppercase text-xs font-bold">Class / Program:</span>
                    <span className="font-bold text-black">{selectedType.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 uppercase text-xs font-bold">Coach:</span>
                    <span className="font-bold text-black">{selectedTrainer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 uppercase text-xs font-bold">Date & Time:</span>
                    <span className="font-bold text-black">
                      {selectedDate} at {selectedTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 uppercase text-xs font-bold">Sessions Booked:</span>
                    <span className="font-bold text-black">{sessionsCount}</span>
                  </div>
                  <div className="h-[1px] bg-zinc-300 my-2"></div>
                  <div className="flex justify-between items-end">
                    <span className="font-heading text-xs font-extrabold uppercase">Total Paid:</span>
                    <span className="font-heading text-lg font-black text-black">${totalPrice}</span>
                  </div>
                </div>

                <Link
                  href="/"
                  className="w-full py-3.5 bg-brand-blue text-black text-center font-heading text-xs font-extrabold tracking-widest brutalist-border border-black rounded-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
                >
                  RETURN TO HOME
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center font-heading text-lg font-black uppercase">
        Loading Booking Form...
      </div>
    }>
      <BookingForm />
    </Suspense>
  );
}
