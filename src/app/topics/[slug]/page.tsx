import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, findTopicBySlug, getAllSlugs } from "@/config/topics";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const result = findTopicBySlug(params.slug);
  if (!result) return { title: "Not Found" };
  return {
    title: `${result.topic.title} - Visual Interview`,
    description: result.topic.description,
  };
}

export default function TopicPage({ params }: { params: { slug: string } }) {
  const result = findTopicBySlug(params.slug);
  if (!result) notFound();

  const { topic, category } = result;

  const allTopics = categories.flatMap((c) =>
    c.topics.map((t) => ({ ...t, categoryColor: c.color }))
  );
  const currentIndex = allTopics.findIndex((t) => t.slug === topic.slug);
  const prev = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const next =
    currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Top nav */}
        <nav className="mb-12 flex items-center gap-2 text-sm text-white/40">
          <Link
            href="/"
            className="transition-colors hover:text-white/70"
          >
            首页
          </Link>
          <span>/</span>
          <span style={{ color: category.color }}>{category.name}</span>
          <span>/</span>
          <span className="text-white/70">{topic.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex items-center gap-4">
            <span className="text-4xl">{topic.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-white">{topic.title}</h1>
              <p className="mt-1 text-white/40">{topic.description}</p>
            </div>
          </div>
          <div
            className="h-1 w-20 rounded-full"
            style={{ backgroundColor: category.color }}
          />
        </header>

        {/* Content placeholder */}
        <article className="min-h-[400px] rounded-xl border border-white/[0.06] bg-white/[0.02] p-8">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-5xl opacity-30">📝</div>
            <h2 className="mb-2 text-lg font-medium text-white/50">
              内容建设中
            </h2>
            <p className="max-w-md text-sm text-white/30">
              这个主题的可视化内容正在编写中，敬请期待。
              你可以在这里添加图解、代码示例和交互式演示。
            </p>
          </div>
        </article>

        {/* Navigation between topics */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/topics/${prev.slug}`}
              className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.05]"
            >
              <div className="text-xs text-white/30">上一个</div>
              <div className="mt-1 font-medium text-white/70 transition-colors group-hover:text-white">
                {prev.icon} {prev.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/topics/${next.slug}`}
              className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-right transition-colors hover:bg-white/[0.05]"
            >
              <div className="text-xs text-white/30">下一个</div>
              <div className="mt-1 font-medium text-white/70 transition-colors group-hover:text-white">
                {next.title} {next.icon}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
