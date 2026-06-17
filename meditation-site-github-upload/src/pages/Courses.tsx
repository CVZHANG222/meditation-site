import { CourseCard } from "../components/CourseCard";
import { SectionHeader } from "../components/SectionHeader";
import { courses } from "../data/courses";

export function Courses() {
  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="课程列表"
        title="选择适合此刻的练习"
        description="这些课程用于日常安静练习参考，你可以按时间、场景和当前状态自由选择。"
      />

      <section className="grid gap-5 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </section>
    </div>
  );
}
