"use client";

import { useState } from "react";
import { categories } from "@/config/topics";
import TopicCard from "@/components/TopicCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = categories
    .map((cat) => ({
      ...cat,
      topics: cat.topics.filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.description.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((cat) => cat.topics.length > 0);

  const totalTopics = categories.reduce((sum, c) => sum + c.topics.length, 0);

  return (
    <div className="min-h-screen">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-[40%] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/[0.03] blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[400px] w-[400px] rounded-full bg-purple-500/[0.03] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 text-xs text-white/50">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {totalTopics} 个面试主题
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Visual Interview
          </h1>
          <p className="mx-auto max-w-xl text-lg text-white/40">
            前端面试知识体系可视化文档，用图解的方式帮你梳理核心知识点
          </p>
        </header>

        {/* Search */}
        <div className="mx-auto mb-14 max-w-md">
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="搜索主题..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/[0.06] bg-white/[0.03] py-3 pl-10 pr-4 text-sm text-white/80 outline-none placeholder:text-white/20 transition-colors focus:border-white/[0.12] focus:bg-white/[0.05]"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {filtered.map((category) => (
            <section key={category.name}>
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <h2 className="text-sm font-medium uppercase tracking-wider text-white/50">
                  {category.name}
                </h2>
                <div className="h-px flex-1 bg-white/[0.04]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.topics.map((topic) => (
                  <TopicCard
                    key={topic.slug}
                    topic={topic}
                    accentColor={category.color}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-white/30">
            没有找到匹配的主题
          </div>
        )}

        {/* Footer */}
        <footer className="mt-20 border-t border-white/[0.04] pt-8 text-center text-xs text-white/20">
          Visual Interview · 持续更新中
        </footer>
      </div>
    </div>
  );
}
