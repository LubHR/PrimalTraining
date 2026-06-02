"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import {
  Heart,
  MessageCircle,
  Share2,
  Trophy,
  Flame,
  Plus,
  X,
  Upload,
  User,
  Sparkles,
  CheckCircle,
} from "lucide-react";

/* ── MOCK DATA ───────────────────────────────────────────────── */
const initialPosts = [
  {
    id: 1,
    username: "marcus_liftz",
    avatarColor: "bg-brand-blue",
    avatarInitials: "ML",
    image: "/images/community/feed-1.png",
    caption: "Hit a new personal record today! 180kg squats feeling lighter than ever. The training program is paying off big time! 🏋️‍♂️💪 #primaltribe #legday #squatpr",
    likes: 142,
    liked: false,
    date: "2 hours ago",
    comments: [
      { id: 1, username: "jessica_v", text: "Monster lift! Congrats man!" },
      { id: 2, username: "david_k", text: "Insane strength! What program are you running?" }
    ]
  },
  {
    id: 2,
    username: "jessica_fit",
    avatarColor: "bg-amber-200",
    avatarInitials: "JF",
    image: "/images/community/feed-2.png",
    caption: "Consistency is key. 6:00 AM empty gym conditioning session done. Burning fat and feeling amazing! 🏃‍♀️🔥 #morningworkout #cardio #conditioning",
    likes: 98,
    liked: false,
    date: "5 hours ago",
    comments: [
      { id: 1, username: "alex_rivera", text: "Flawless work ethic, Jessica!" }
    ]
  },
  {
    id: 3,
    username: "david_kim",
    avatarColor: "bg-red-200",
    avatarInitials: "DK",
    image: "/images/community/feed-3.png",
    caption: "CrossFit WOD absolutely crushed. Time: 12:45. Shoutout to Coach Michael for pushing me to my absolute limits today! ⚡💥 #crossfit #wod #embracetheburn",
    likes: 215,
    liked: false,
    date: "Yesterday",
    comments: [
      { id: 1, username: "michael_chang", text: "You crushed it today David, elite effort!" },
      { id: 2, username: "marcus_liftz", text: "12:45 is a crazy time for that WOD, respect!" }
    ]
  }
];

const initialChallenges = [
  {
    id: 1,
    title: "30 Day Strength Challenge",
    description: "Squat, bench, and deadlift target progression.",
    progress: 18,
    total: 30,
    participants: 842,
    joined: false
  },
  {
    id: 2,
    title: "Metabolic Fat Loss Program",
    description: "High-intensity cardio and clean nutrition track.",
    progress: 12,
    total: 28,
    participants: 1204,
    joined: false
  },
  {
    id: 3,
    title: "Beginner Fitness Challenge",
    description: "Foundational active conditioning and bodyweight work.",
    progress: 5,
    total: 14,
    participants: 650,
    joined: false
  }
];

const leaderboard = [
  { rank: 1, name: "Marcus Miller", points: 12450, badge: "🥇 GOLD", initials: "MM", color: "bg-brand-blue" },
  { rank: 2, name: "Jessica Vance", points: 10890, badge: "🥈 SILVER", initials: "JV", color: "bg-amber-200" },
  { rank: 3, name: "David Kim", points: 9750, badge: "🥉 BRONZE", initials: "DK", color: "bg-red-200" },
  { rank: 4, name: "Emily Stone", points: 8240, badge: "PRO", initials: "ES", color: "bg-green-200" },
  { rank: 5, name: "Chris Evans", points: 7910, badge: "PRO", initials: "CE", color: "bg-indigo-200" }
];

/* ═══════════════════════════════════════════════════════════════ */
export default function CommunityPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [challenges, setChallenges] = useState(initialChallenges);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Post Form State
  const [caption, setCaption] = useState("");
  const [mockImgFile, setMockImgFile] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<Record<number, string>>({});
  const [openComments, setOpenComments] = useState<Record<number, boolean>>({});

  // Real-time Like toggle
  const handleLike = (postId: number) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1
          };
        }
        return post;
      })
    );
  };

  // Toggle comments expand/collapse
  const toggleComments = (postId: number) => {
    setOpenComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  // Add Comment in real-time
  const handleAddComment = (postId: number, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = newCommentText[postId]?.trim();
    if (!commentText) return;

    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              { id: Date.now(), username: "you_primal", text: commentText }
            ]
          };
        }
        return post;
      })
    );

    // Clear input
    setNewCommentText(prev => ({
      ...prev,
      [postId]: ""
    }));
  };

  // Join Challenge toggle
  const handleJoinChallenge = (challengeId: number) => {
    setChallenges(prev =>
      prev.map(ch => {
        if (ch.id === challengeId) {
          return {
            ...ch,
            joined: !ch.joined,
            participants: ch.joined ? ch.participants - 1 : ch.participants + 1,
            progress: ch.joined ? ch.progress - 1 : ch.progress + 1
          };
        }
        return ch;
      })
    );
  };

  // Create Mock Post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;

    // Pick random gym feed image as mock
    const randomFeedImages = [
      "/images/community/feed-1.png",
      "/images/community/feed-2.png",
      "/images/community/feed-3.png"
    ];
    const chosenImage = randomFeedImages[Math.floor(Math.random() * randomFeedImages.length)];

    const newPost = {
      id: Date.now(),
      username: "you_primal",
      avatarColor: "bg-brand-blue",
      avatarInitials: "YP",
      image: chosenImage,
      caption: caption.trim(),
      likes: 0,
      liked: false,
      date: "Just now",
      comments: []
    };

    setPosts(prev => [newPost, ...prev]);
    setCaption("");
    setMockImgFile(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-16">
      <Navbar />

      {/* ── 1. HERO SECTION ────────────────────────────────────── */}
      <section className="relative w-full brutalist-border-b bg-brand-bg py-16 md:py-24 px-6 md:px-12 overflow-hidden">
        {/* Floating animated shapes background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full border border-black animate-pulse" />
          <div className="absolute bottom-10 right-20 w-44 h-44 rounded-md border border-black rotate-45 animate-bounce duration-[8000ms]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-md font-heading text-xs font-black tracking-wider text-black brutalist-border mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
              PRIMAL SOCIAL
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl sm:text-6xl font-black tracking-tighter leading-none mb-4 uppercase"
            >
              FITNESS <span className="text-brand-blue">COMMUNITY</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-zinc-700 max-w-lg"
            >
              Share your progress, stay motivated, join weekly training challenges, and climb the leaderboard!
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="shrink-0"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-8 py-4 font-heading text-xs font-black tracking-widest text-black brutalist-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              SHARE PROGRESS
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT (GRID) ────────────────────────────────── */}
      <section className="max-w-full px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* ── 2. COMMUNITY FEED (LEFT/CENTER) ───────────────────── */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="font-heading text-2xl font-black uppercase tracking-tight text-black mb-6 flex items-center gap-2">
              <Flame className="w-6 h-6 text-brand-blue" />
              ACTIVITY FEED
            </h2>

            <AnimatePresence initial={false}>
              {posts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-md brutalist-border border-black bg-white overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between bg-zinc-50 border-b border-black">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${post.avatarColor} brutalist-border border-black flex items-center justify-center font-heading text-xs font-black text-black`}>
                        {post.avatarInitials}
                      </div>
                      <div>
                        <h4 className="font-heading text-sm font-black text-black tracking-tight">{post.username}</h4>
                        <p className="font-sans text-[10px] text-zinc-500">{post.date}</p>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-brand-blue" />
                  </div>

                  {/* Post Image */}
                  <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                    <Image
                      src={post.image}
                      alt="User progress picture"
                      fill
                      priority={idx === 0}
                      className="object-cover"
                    />
                  </div>

                  {/* Action Bar */}
                  <div className="p-4 brutalist-border-t border-black flex items-center justify-between">
                    <div className="flex gap-4">
                      {/* Like button */}
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center gap-1.5 font-heading text-xs font-black tracking-wider transition-colors cursor-pointer group ${
                          post.liked ? "text-red-500" : "text-black hover:text-brand-blue"
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${post.liked ? "fill-current" : "transition-transform group-hover:scale-110"}`} />
                        {post.likes} LIKES
                      </button>

                      {/* Comment button */}
                      <button
                        onClick={() => toggleComments(post.id)}
                        className="flex items-center gap-1.5 font-heading text-xs font-black tracking-wider text-black hover:text-brand-blue transition-colors cursor-pointer group"
                      >
                        <MessageCircle className="w-5 h-5 transition-transform group-hover:scale-110" />
                        {post.comments.length} COMMENTS
                      </button>
                    </div>

                    <button className="text-black hover:text-brand-blue transition-colors cursor-pointer">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Caption & Body */}
                  <div className="p-4 brutalist-border-t border-black bg-zinc-50">
                    <p className="font-sans text-xs sm:text-sm text-zinc-800 leading-relaxed">
                      <span className="font-heading font-black text-black mr-2">@{post.username}</span>
                      {post.caption}
                    </p>
                  </div>

                  {/* Interactive Comments Collapse */}
                  <div className="brutalist-border-t border-black bg-white">
                    {/* Collapsible content */}
                    {openComments[post.id] && (
                      <div className="p-4 border-b border-black space-y-3 bg-white">
                        {post.comments.length === 0 ? (
                          <p className="font-sans text-xs italic text-zinc-500">No comments yet. Be the first to leave one!</p>
                        ) : (
                          post.comments.map(c => (
                            <div key={c.id} className="text-xs sm:text-sm text-zinc-800 leading-normal">
                              <span className="font-heading font-black text-black mr-1.5">@{c.username}</span>
                              {c.text}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {/* Quick Add Comment Form */}
                    <form onSubmit={(e) => handleAddComment(post.id, e)} className="flex items-center h-12">
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={newCommentText[post.id] || ""}
                        onChange={(e) => setNewCommentText(prev => ({ ...prev, [post.id]: e.target.value }))}
                        className="flex-1 h-full px-4 font-sans text-xs focus:outline-none border-r border-black"
                      />
                      <button
                        type="submit"
                        className="px-6 h-full bg-brand-bg font-heading text-xs font-black tracking-wider text-black hover:bg-brand-blue transition-colors cursor-pointer"
                      >
                        POST
                      </button>
                    </form>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>

            {/* Mock Infinite Scroll Indicator */}
            <div className="py-8 text-center">
              <span className="inline-block px-4 py-2 bg-brand-bg brutalist-border border-black rounded font-heading text-xs font-black tracking-wider uppercase">
                YOU'RE ALL CAUGHT UP! 🎉
              </span>
            </div>
          </div>

          {/* ── SIDEBAR (RIGHT COLUMN) ────────────────────────────── */}
          <div className="space-y-10">

            {/* ── 3. CHALLENGES SIDEBAR ────────────────────────────── */}
            <div className="rounded-md brutalist-border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-heading text-lg font-black uppercase tracking-tight text-black mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-brand-blue" />
                ACTIVE CHALLENGES
              </h3>
              <p className="font-sans text-xs text-zinc-500 mb-6">
                Push your limits and earn points to climb the leaderboard rank.
              </p>

              <div className="space-y-6">
                {challenges.map((ch) => {
                  const percent = Math.min(100, Math.floor((ch.progress / ch.total) * 100));
                  return (
                    <div key={ch.id} className="p-4 bg-brand-bg rounded-md brutalist-border border-black flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h4 className="font-heading text-sm font-black text-black uppercase leading-tight">
                            {ch.title}
                          </h4>
                          {ch.joined && (
                            <span className="flex items-center gap-0.5 text-[10px] font-heading font-black text-green-700 bg-green-100 border border-green-300 px-1.5 py-0.5 rounded">
                              <CheckCircle className="w-3.5 h-3.5" />
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <p className="font-sans text-[11px] text-zinc-600 mb-3">{ch.description}</p>
                        
                        {/* Progress bar */}
                        <div className="w-full bg-zinc-200 h-2.5 rounded-full brutalist-border border-black overflow-hidden mb-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percent}%` }}
                            transition={{ duration: 0.5 }}
                            className="bg-brand-blue h-full"
                          />
                        </div>
                        <div className="flex justify-between text-[10px] font-heading font-black text-zinc-600">
                          <span>{ch.progress} / {ch.total} DAYS</span>
                          <span>{percent}% DONE</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-black/10 mt-4 pt-3 text-[11px]">
                        <span className="font-sans text-zinc-500">
                          <strong className="text-black">{ch.participants}</strong> participants
                        </span>
                        <button
                          onClick={() => handleJoinChallenge(ch.id)}
                          className={`px-4 py-1.5 rounded font-heading text-[10px] font-black tracking-wider brutalist-border border-black cursor-pointer transition-all ${
                            ch.joined
                              ? "bg-white text-black shadow-none"
                              : "bg-brand-blue text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                          }`}
                        >
                          {ch.joined ? "LEAVE" : "JOIN"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── 4. LEADERBOARD SECTION ───────────────────────────── */}
            <div className="rounded-md brutalist-border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-heading text-lg font-black uppercase tracking-tight text-black mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-brand-blue" />
                LEADERBOARD
              </h3>
              <p className="font-sans text-xs text-zinc-500 mb-6">
                Earn XP by completing workouts, logs, and active challenges.
              </p>

              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div
                    key={user.rank}
                    className="flex items-center justify-between p-3 rounded-md brutalist-border border-black bg-zinc-50 hover:bg-brand-bg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {/* Rank number */}
                      <span className="font-heading text-sm font-black w-4 text-center">
                        {user.rank}
                      </span>
                      {/* Avatar initials */}
                      <div className={`w-8 h-8 rounded-full ${user.color} brutalist-border border-black flex items-center justify-center font-heading text-xs font-black text-black`}>
                        {user.initials}
                      </div>
                      <div>
                        <h4 className="font-heading text-xs font-black text-black leading-none">{user.name}</h4>
                        <span className="text-[10px] font-heading font-black text-zinc-400 uppercase tracking-widest">{user.badge}</span>
                      </div>
                    </div>

                    <span className="font-heading text-xs font-black text-black">
                      {user.points.toLocaleString("en-US")} PTS
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── 5. CREATE POST MODAL ──────────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md bg-white brutalist-border border-black p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-10 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-md brutalist-border border-black flex items-center justify-center bg-white hover:bg-brand-blue hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 text-black" />
              </button>

              <h3 className="font-heading text-xl font-black uppercase text-black mb-1">
                SHARE PROGRESS
              </h3>
              <p className="font-sans text-xs text-zinc-500 mb-6">
                Post your workout achievements to the community feed.
              </p>

              <form onSubmit={handleCreatePost} className="space-y-6">
                {/* Drag-drop mock image selector */}
                <div
                  onClick={() => setMockImgFile("selected")}
                  className={`border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
                    mockImgFile
                      ? "border-green-500 bg-green-50/40 text-green-900"
                      : "border-black bg-zinc-50 hover:bg-brand-bg text-zinc-500"
                  }`}
                >
                  {mockImgFile ? (
                    <>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                      <span className="font-heading text-xs font-black">IMAGE ATTACHED SUCCESSFULLY!</span>
                      <span className="font-sans text-[10px] text-zinc-500">Gym photo simulation will be generated.</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-black" />
                      <span className="font-heading text-xs font-black text-black">SELECT PROGRESS PICTURE</span>
                      <span className="font-sans text-[10px] text-zinc-400">Click to upload gym / transformation photo</span>
                    </>
                  )}
                </div>

                {/* Caption input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-black">
                    Post Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write something about your progress today... (e.g. barbell progression, conditioning, WOD time, etc.)"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full px-4 py-3 rounded-md bg-white brutalist-border border-black font-sans text-sm focus:outline-none focus:bg-zinc-50 resize-none h-[110px]"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 text-center bg-white text-black font-heading text-xs font-black tracking-widest brutalist-border border-black rounded hover:bg-zinc-50 cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 text-center bg-brand-blue text-black font-heading text-xs font-black tracking-widest brutalist-border border-black rounded hover:bg-brand-hover hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all cursor-pointer"
                  >
                    POST PROGRESS
                  </button>
                </div>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
