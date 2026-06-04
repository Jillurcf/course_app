import { useEffect } from "react";
import { syncCourses } from "../features/courses/logic/syncCourses";
import { getLocalCourses } from "../features/courses/repo/course.repo";
import { useCourseStore } from "../store/course.store";

export const useCourses = () => {
  const setCourses = useCourseStore((s) => s.setCourses);

  useEffect(() => {
    const load = async () => {
      // 1. Load local first
      const local = await getLocalCourses();
      setCourses(local);

      // 2. Sync server in background
      await syncCourses();

      // 3. Reload updated data
      const updated = await getLocalCourses();
      setCourses(updated);
    };

    load();
  }, []);
};