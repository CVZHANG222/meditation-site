import type { Course } from "../types/meditation";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="rounded-full bg-mist-100 px-3 py-1 text-xs text-mist-700 dark:bg-white/10 dark:text-mist-100">
          {course.tag}
        </span>
        <span className="text-sm text-ink/55 dark:text-mist-100/60">{course.duration}</span>
      </div>
      <h2 className="text-xl font-semibold text-ink dark:text-mist-50">{course.title}</h2>
      <p className="mt-2 text-sm text-clay dark:text-mist-200">{course.level}</p>
      <p className="mt-4 leading-7 text-ink/65 dark:text-mist-100/70">{course.description}</p>
      {course.mediaUrl ? (
        <video
          className="mt-5 aspect-video w-full rounded-lg bg-ink/10 object-cover dark:bg-white/10"
          controls
          preload="metadata"
          src={course.mediaUrl}
        >
          当前浏览器不支持视频播放。
        </video>
      ) : null}
    </article>
  );
}
