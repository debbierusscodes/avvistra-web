import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  Lock,
  LogOut,
  Megaphone,
  MessageSquare,
  PlayCircle,
  Plus,
  Send,
  Shield,
  Trash2,
  Unlock,
  Users,
} from "lucide-react";
import { auth, db, googleProvider } from "../lib/firebase";
import * as lmsData from "../data/lmsData";

const ADMIN_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL || "contact.avvistra@gmail.com";

const INITIAL_COURSES =
  lmsData.LMS_COURSES || lmsData.DEFAULT_COURSES || lmsData.COURSES || [];

const INITIAL_COHORTS = lmsData.LMS_COHORTS ||
  lmsData.COHORTS ||
  lmsData.DEFAULT_COHORTS || [
    { id: "cohort-1", label: "Cohort 1 (Current)" },
    { id: "cohort-2", label: "Cohort 2" },
  ];

function extractYouTubeId(input) {
  if (!input) return "";
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").slice(0, 11);
    }
    const v = url.searchParams.get("v");
    if (v) return v.slice(0, 11);
    const parts = url.pathname.split("/");
    const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts");
    if (embedIdx !== -1 && parts[embedIdx + 1]) {
      return parts[embedIdx + 1].slice(0, 11);
    }
  } catch {
    return trimmed;
  }
  return trimmed;
}

function getAllLessons(course) {
  if (!course || !Array.isArray(course.weeks)) return [];
  return course.weeks.flatMap((week) =>
    Array.isArray(week.lessons) ? week.lessons : [],
  );
}

export default function StudentLmsPage({
  showToast,
  openPage,
  scrollToSection,
}) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);

  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [activeCourseId, setActiveCourseId] = useState(
    INITIAL_COURSES[0]?.id || "",
  );
  const [activeLessonId, setActiveLessonId] = useState(
    INITIAL_COURSES[0]?.weeks?.[0]?.lessons?.[0]?.id || "",
  );
  const [activeTab, setActiveTab] = useState("lesson");

  const [studentDoc, setStudentDoc] = useState(null);
  const [weekLocks, setWeekLocks] = useState({});
  const [allStudents, setAllStudents] = useState([]);

  const [announcements, setAnnouncements] = useState([]);
  const [qaItems, setQaItems] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  // Lesson quiz & notes state
  const [selectedQuizOption, setSelectedQuizOption] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  // Student Q&A & assignment submission drafts
  const [qaQuestion, setQaQuestion] = useState("");
  const [assignmentUrls, setAssignmentUrls] = useState({});
  const [submittingAssignmentId, setSubmittingAssignmentId] = useState("");

  // Instructor Announcement & Q&A reply state
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [annPinned, setAnnPinned] = useState(true);
  const [qaReplies, setQaReplies] = useState({});
  const [submissionFeedbacks, setSubmissionFeedbacks] = useState({});

  // Instructor Course / Week / Lesson / Resource Manager state
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseSubtitle, setNewCourseSubtitle] = useState("");
  const [newCourseBadge, setNewCourseBadge] = useState("New Track");
  const [editingCourse, setEditingCourse] = useState(false);
  const [editCourseTitle, setEditCourseTitle] = useState("");
  const [editCourseSubtitle, setEditCourseSubtitle] = useState("");
  const [editCourseBadge, setEditCourseBadge] = useState("");

  const [newWeekTitle, setNewWeekTitle] = useState("");
  const [editingWeekId, setEditingWeekId] = useState("");
  const [editWeekTitle, setEditWeekTitle] = useState("");

  const [targetWeekId, setTargetWeekId] = useState("");
  const [lessonForm, setLessonForm] = useState({
    id: "",
    title: "",
    duration: "12 min",
    youtubeUrl: "",
    summary: "",
  });

  const [targetLessonIdForRes, setTargetLessonIdForRes] = useState("");
  const [resourceForm, setResourceForm] = useState({
    index: -1,
    label: "",
    url: "",
  });

  // Instructor Assignment & Capstone Publisher state
  const [assignmentForm, setAssignmentForm] = useState({
    id: "",
    title: "",
    type: "Assignment",
    weekLabel: "",
    dueDate: "",
    instructions: "",
    published: true,
  });

  const playerRef = useRef(null);

  const isAdmin = useMemo(() => {
    if (!user?.email) return false;
    return user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
  }, [user]);

  const activeCourse = useMemo(() => {
    return courses.find((c) => c.id === activeCourseId) || courses[0] || null;
  }, [courses, activeCourseId]);

  const allLessonsInCourse = useMemo(
    () => getAllLessons(activeCourse),
    [activeCourse],
  );

  const activeLesson = useMemo(() => {
    return (
      allLessonsInCourse.find((l) => l.id === activeLessonId) ||
      allLessonsInCourse[0] ||
      null
    );
  }, [allLessonsInCourse, activeLessonId]);

  const courseAssignments = useMemo(() => {
    return Array.isArray(activeCourse?.assignments)
      ? activeCourse.assignments
      : [];
  }, [activeCourse]);

  const publishedAssignments = useMemo(() => {
    return courseAssignments.filter((a) => a.published !== false);
  }, [courseAssignments]);

  const completedLessonsMap = studentDoc?.completedLessons || {};
  const engagedLessonsMap = studentDoc?.engagedLessons || {};
  const savedNotesForLesson = useMemo(() => {
    if (!activeLesson?.id) return [];
    const raw = studentDoc?.notes?.[activeLesson.id];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === "string" && raw.trim()) {
      return [{ id: "legacy", text: raw, createdAt: "" }];
    }
    return [];
  }, [studentDoc, activeLesson]);

  const completedCount = useMemo(() => {
    return allLessonsInCourse.filter((l) => Boolean(completedLessonsMap[l.id]))
      .length;
  }, [allLessonsInCourse, completedLessonsMap]);

  const progressPct = useMemo(() => {
    if (allLessonsInCourse.length === 0) return 0;
    return Math.round((completedCount / allLessonsInCourse.length) * 100);
  }, [completedCount, allLessonsInCourse.length]);

  const loadCourses = useCallback(async () => {
    try {
      const snap = await getDocs(collection(db, "lms_courses"));
      if (snap.empty) {
        setCourses(INITIAL_COURSES);
        return;
      }
      const firestoreCourses = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      const mergedMap = new Map();
      INITIAL_COURSES.forEach((c) => mergedMap.set(c.id, c));
      firestoreCourses.forEach((c) => mergedMap.set(c.id, c));
      const mergedList = Array.from(mergedMap.values());
      setCourses(mergedList);
      setActiveCourseId((prev) =>
        mergedList.some((c) => c.id === prev) ? prev : mergedList[0]?.id || "",
      );
    } catch (err) {
      console.error("Error loading courses:", err);
    }
  }, []);

  const refreshCohortFeeds = useCallback(
    async (cohortId, courseId, adminFlag, userEmail) => {
      try {
        const annSnap = await getDocs(
          query(
            collection(db, "lms_announcements"),
            orderBy("createdAt", "desc"),
          ),
        );
        const anns = annSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter(
            (a) => a.cohortId === "all" || a.cohortId === cohortId || adminFlag,
          );
        setAnnouncements(anns);

        const qaSnap = await getDocs(
          query(collection(db, "lms_qa"), orderBy("createdAt", "desc")),
        );
        const qas = qaSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter(
            (q) => q.cohortId === "all" || q.cohortId === cohortId || adminFlag,
          );
        setQaItems(qas);

        const subQuery = adminFlag
          ? query(
              collection(db, "lms_submissions"),
              orderBy("createdAt", "desc"),
            )
          : query(
              collection(db, "lms_submissions"),
              where("studentEmail", "==", userEmail),
            );
        const subSnap = await getDocs(subQuery);
        const subs = subSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((s) => !courseId || s.courseId === courseId);
        setSubmissions(subs);
      } catch (err) {
        console.error("Error loading feeds:", err);
      }
    },
    [],
  );

  const loadAllStudents = useCallback(async () => {
    try {
      const snap = await getDocs(collection(db, "lms_students"));
      setAllStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error("Error loading student roster:", err);
    }
  }, []);

  const loadStudentAndSettings = useCallback(
    async (firebaseUser) => {
      if (!firebaseUser?.email) return;
      const emailKey = firebaseUser.email.toLowerCase();
      const adminFlag = emailKey === ADMIN_EMAIL.toLowerCase();

      try {
        const studentRef = doc(db, "lms_students", emailKey);
        const studentSnap = await getDoc(studentRef);
        let profileData;

        if (!studentSnap.exists()) {
          profileData = {
            name: firebaseUser.displayName || emailKey.split("@")[0],
            email: emailKey,
            cohortId: INITIAL_COHORTS[0]?.id || "cohort-1",
            enrolledCourses: INITIAL_COURSES.map((c) => c.id),
            completedLessons: {},
            engagedLessons: {},
            notes: {},
          };
          await setDoc(studentRef, profileData);
        } else {
          profileData = studentSnap.data();
        }
        setStudentDoc(profileData);

        const locksSnap = await getDoc(doc(db, "lms_settings", "weekLocks"));
        if (locksSnap.exists()) {
          setWeekLocks(locksSnap.data() || {});
        }

        await refreshCohortFeeds(
          profileData.cohortId || "cohort-1",
          activeCourseId,
          adminFlag,
          emailKey,
        );

        if (adminFlag) {
          await loadAllStudents();
        }
      } catch (err) {
        console.error("Error loading student profile:", err);
        showToast?.("Could not sync LMS workspace.", "error");
      }
    },
    [activeCourseId, loadAllStudents, refreshCohortFeeds, showToast],
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      if (firebaseUser) {
        await loadCourses();
        await loadStudentAndSettings(firebaseUser);
      }
    });
    return () => unsub();
  }, [loadCourses, loadStudentAndSettings]);

  const markLessonEngaged = useCallback(
    async (lessonId) => {
      if (!user?.email || !lessonId) return;
      if (engagedLessonsMap[lessonId]) return;
      const emailKey = user.email.toLowerCase();
      const nextEngaged = { ...engagedLessonsMap, [lessonId]: true };
      setStudentDoc((prev) =>
        prev ? { ...prev, engagedLessons: nextEngaged } : prev,
      );
      try {
        await updateDoc(doc(db, "lms_students", emailKey), {
          [`engagedLessons.${lessonId}`]: true,
        });
      } catch (err) {
        console.error("Failed to record engagement:", err);
      }
    },
    [engagedLessonsMap, user],
  );

  // YouTube IFrame API integration to unlock completion on video end
  useEffect(() => {
    if (!user || activeTab !== "lesson" || !activeLesson?.youtubeId)
      return undefined;

    let isMounted = true;
    const ytId = extractYouTubeId(activeLesson.youtubeId);
    if (!ytId) return undefined;

    const initPlayer = () => {
      if (!isMounted || !window.YT || !window.YT.Player) return;
      const container = document.getElementById("avvistra-yt-player");
      if (!container) return;

      if (
        playerRef.current &&
        typeof playerRef.current.destroy === "function"
      ) {
        playerRef.current.destroy();
      }

      playerRef.current = new window.YT.Player("avvistra-yt-player", {
        videoId: ytId,
        playerVars: { rel: 0, modestbranding: 1 },
        events: {
          onStateChange: (event) => {
            if (event.data === 0) {
              markLessonEngaged(activeLesson.id);
              showToast?.(
                "Video finished — you can now mark this lesson complete!",
              );
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        initPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (
        playerRef.current &&
        typeof playerRef.current.destroy === "function"
      ) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [activeLesson, activeTab, markLessonEngaged, showToast, user]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast?.("Signed in to Avvistra LMS");
    } catch (err) {
      console.error(err);
      showToast?.("Google sign-in was cancelled or failed.", "error");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setStudentDoc(null);
    showToast?.("Signed out of Avvistra LMS");
  };

  const selectCourse = (courseId) => {
    setActiveCourseId(courseId);
    const chosen = courses.find((c) => c.id === courseId);
    const firstLesson = chosen?.weeks?.[0]?.lessons?.[0];
    setActiveLessonId(firstLesson?.id || "");
    setSelectedQuizOption(null);
    setQuizFeedback("");
    setNoteInput("");
    if (user?.email && studentDoc) {
      refreshCohortFeeds(
        studentDoc.cohortId || "cohort-1",
        courseId,
        isAdmin,
        user.email.toLowerCase(),
      );
    }
  };

  const selectLesson = (lesson) => {
    const isLocked = Boolean(weekLocks[lesson.id]) && !isAdmin;
    if (isLocked) {
      showToast?.(
        "This lesson is currently locked by your instructor.",
        "error",
      );
      return;
    }
    setActiveLessonId(lesson.id);
    setActiveTab("lesson");
    setSelectedQuizOption(null);
    setQuizFeedback("");
    setNoteInput("");
  };

  const handleToggleComplete = async () => {
    if (!activeLesson || !user?.email) return;
    const alreadyCompleted = Boolean(completedLessonsMap[activeLesson.id]);
    const hasEngaged = Boolean(engagedLessonsMap[activeLesson.id]);

    if (!alreadyCompleted && !hasEngaged) {
      showToast?.(
        "Watch the video to the end or open a lesson resource first to unlock completion.",
        "error",
      );
      return;
    }

    const emailKey = user.email.toLowerCase();
    const nextVal = !alreadyCompleted;
    const nextCompleted = {
      ...completedLessonsMap,
      [activeLesson.id]: nextVal,
    };
    setStudentDoc((prev) =>
      prev ? { ...prev, completedLessons: nextCompleted } : prev,
    );
    try {
      await updateDoc(doc(db, "lms_students", emailKey), {
        [`completedLessons.${activeLesson.id}`]: nextVal,
      });
      showToast?.(
        nextVal ? "Lesson marked complete!" : "Lesson marked incomplete.",
      );
    } catch (err) {
      console.error(err);
      showToast?.("Failed to update progress.", "error");
    }
  };

  const handleCheckQuiz = () => {
    if (!activeLesson?.quiz || selectedQuizOption === null) return;
    if (selectedQuizOption === activeLesson.quiz.correctIndex) {
      setQuizFeedback("Correct! Well done.");
    } else {
      setQuizFeedback("Not quite — try reviewing the lesson summary above.");
    }
  };

  const handleSaveNote = async () => {
    if (!activeLesson?.id || !user?.email) return;
    const trimmed = noteInput.trim();
    if (!trimmed) {
      showToast?.("Write a note before saving.", "error");
      return;
    }
    setSavingNote(true);
    const emailKey = user.email.toLowerCase();
    const newEntry = {
      id: `note_${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toLocaleString(),
    };
    const nextList = [newEntry, ...savedNotesForLesson];
    const nextNotesMap = {
      ...(studentDoc?.notes || {}),
      [activeLesson.id]: nextList,
    };

    try {
      await updateDoc(doc(db, "lms_students", emailKey), {
        [`notes.${activeLesson.id}`]: nextList,
      });
      setStudentDoc((prev) => (prev ? { ...prev, notes: nextNotesMap } : prev));
      setNoteInput("");
      showToast?.("Study note saved");
    } catch (err) {
      console.error(err);
      showToast?.("Could not save note.", "error");
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!activeLesson?.id || !user?.email) return;
    const emailKey = user.email.toLowerCase();
    const nextList = savedNotesForLesson.filter((n) => n.id !== noteId);
    const nextNotesMap = {
      ...(studentDoc?.notes || {}),
      [activeLesson.id]: nextList,
    };
    try {
      await updateDoc(doc(db, "lms_students", emailKey), {
        [`notes.${activeLesson.id}`]: nextList,
      });
      setStudentDoc((prev) => (prev ? { ...prev, notes: nextNotesMap } : prev));
      showToast?.("Note deleted");
    } catch (err) {
      console.error(err);
      showToast?.("Could not delete note.", "error");
    }
  };

  const handleSubmitAssignment = async (assignment) => {
    if (!user?.email || !activeCourse || !assignment) return;
    const urlVal = (assignmentUrls[assignment.id] || "").trim();
    if (!urlVal) {
      showToast?.("Please paste a valid project or document link.", "error");
      return;
    }
    setSubmittingAssignmentId(assignment.id);
    try {
      await addDoc(collection(db, "lms_submissions"), {
        cohortId: studentDoc?.cohortId || "cohort-1",
        courseId: activeCourse.id,
        courseLabel: activeCourse.title,
        assignmentId: assignment.id,
        assignmentTitle: assignment.title,
        assignmentType: assignment.type || "Assignment",
        lessonId: activeLesson?.id || "",
        moduleLabel:
          assignment.weekLabel || activeLesson?.title || "Coursework",
        studentName: studentDoc?.name || user.displayName || user.email,
        studentEmail: user.email.toLowerCase(),
        url: urlVal,
        status: "Pending Review",
        feedback: "",
        createdAt: serverTimestamp(),
      });
      setAssignmentUrls((prev) => ({ ...prev, [assignment.id]: "" }));
      showToast?.(`Submitted "${assignment.title}"!`);
      await refreshCohortFeeds(
        studentDoc?.cohortId || "cohort-1",
        activeCourse.id,
        isAdmin,
        user.email.toLowerCase(),
      );
    } catch (err) {
      console.error(err);
      showToast?.("Failed to submit assignment.", "error");
    } finally {
      setSubmittingAssignmentId("");
    }
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    if (!qaQuestion.trim() || !user?.email) return;
    try {
      await addDoc(collection(db, "lms_qa"), {
        cohortId: studentDoc?.cohortId || "cohort-1",
        cohortLabel:
          INITIAL_COHORTS.find((c) => c.id === studentDoc?.cohortId)?.label ||
          "Cohort",
        module: activeLesson?.title || activeCourse?.title || "General",
        studentName: studentDoc?.name || user.displayName || user.email,
        upvotes: 0,
        question: qaQuestion.trim(),
        reply: "",
        createdAt: serverTimestamp(),
      });
      setQaQuestion("");
      showToast?.("Question posted to Cohort Q&A");
      await refreshCohortFeeds(
        studentDoc?.cohortId || "cohort-1",
        activeCourseId,
        isAdmin,
        user.email.toLowerCase(),
      );
    } catch (err) {
      console.error(err);
      showToast?.("Could not post question.", "error");
    }
  };

  const handleUpvoteQa = async (item) => {
    try {
      await updateDoc(doc(db, "lms_qa", item.id), {
        upvotes: (item.upvotes || 0) + 1,
      });
      setQaItems((prev) =>
        prev.map((q) =>
          q.id === item.id ? { ...q, upvotes: (q.upvotes || 0) + 1 } : q,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };

  // --- Instructor Helpers ---
  const persistCourseUpdate = async (updatedCourse) => {
    await setDoc(doc(db, "lms_courses", updatedCourse.id), updatedCourse);
    setCourses((prev) =>
      prev.map((c) => (c.id === updatedCourse.id ? updatedCourse : c)),
    );
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    if (!newCourseTitle.trim()) return;
    const id = `course_${Date.now()}`;
    const newCourse = {
      id,
      title: newCourseTitle.trim(),
      subtitle: newCourseSubtitle.trim() || "Practical Cohort Track",
      badge: newCourseBadge.trim() || "New Track",
      weeks: [],
      assignments: [],
    };
    try {
      await setDoc(doc(db, "lms_courses", id), newCourse);
      setCourses((prev) => [...prev, newCourse]);
      setActiveCourseId(id);
      setActiveLessonId("");
      setNewCourseTitle("");
      setNewCourseSubtitle("");
      showToast?.(`Created empty course "${newCourse.title}"`);
    } catch (err) {
      console.error(err);
      showToast?.("Failed to create course.", "error");
    }
  };

  const handleSaveCourseEdit = async () => {
    if (!activeCourse || !editCourseTitle.trim()) return;
    const updated = {
      ...activeCourse,
      title: editCourseTitle.trim(),
      subtitle: editCourseSubtitle.trim(),
      badge: editCourseBadge.trim() || "Track",
    };
    try {
      await persistCourseUpdate(updated);
      setEditingCourse(false);
      showToast?.("Course updated");
    } catch (err) {
      console.error(err);
      showToast?.("Could not update course.", "error");
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm("Delete this entire course and its weeks/lessons?")) {
      return;
    }
    try {
      await deleteDoc(doc(db, "lms_courses", courseId));
      const remaining = courses.filter((c) => c.id !== courseId);
      setCourses(remaining);
      if (activeCourseId === courseId) {
        setActiveCourseId(remaining[0]?.id || "");
        setActiveLessonId(remaining[0]?.weeks?.[0]?.lessons?.[0]?.id || "");
      }
      showToast?.("Course deleted");
    } catch (err) {
      console.error(err);
      showToast?.("Could not delete course.", "error");
    }
  };

  const handleAddWeek = async (e) => {
    e.preventDefault();
    if (!activeCourse || !newWeekTitle.trim()) return;
    const newWeek = {
      id: `week_${Date.now()}`,
      title: newWeekTitle.trim(),
      lessons: [],
    };
    const updated = {
      ...activeCourse,
      weeks: [...(activeCourse.weeks || []), newWeek],
    };
    try {
      await persistCourseUpdate(updated);
      setNewWeekTitle("");
      setTargetWeekId(newWeek.id);
      showToast?.("Week added");
    } catch (err) {
      console.error(err);
      showToast?.("Failed to add week.", "error");
    }
  };

  const handleSaveWeekEdit = async (weekId) => {
    if (!activeCourse || !editWeekTitle.trim()) return;
    const updated = {
      ...activeCourse,
      weeks: (activeCourse.weeks || []).map((w) =>
        w.id === weekId ? { ...w, title: editWeekTitle.trim() } : w,
      ),
    };
    try {
      await persistCourseUpdate(updated);
      setEditingWeekId("");
      showToast?.("Week updated");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteWeek = async (weekId) => {
    if (!activeCourse) return;
    if (!window.confirm("Delete this week and all lessons inside it?")) return;
    const updated = {
      ...activeCourse,
      weeks: (activeCourse.weeks || []).filter((w) => w.id !== weekId),
    };
    try {
      await persistCourseUpdate(updated);
      showToast?.("Week deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveLesson = async (e) => {
    e.preventDefault();
    if (!activeCourse) return;
    const weekIdToUse = targetWeekId || activeCourse.weeks?.[0]?.id;
    if (!weekIdToUse) {
      showToast?.("Create a week first before adding a lesson.", "error");
      return;
    }
    if (!lessonForm.title.trim()) return;

    const ytId = extractYouTubeId(lessonForm.youtubeUrl);
    const isEditing = Boolean(lessonForm.id);
    const lessonObj = {
      id: lessonForm.id || `lesson_${Date.now()}`,
      title: lessonForm.title.trim(),
      duration: lessonForm.duration.trim() || "10 min",
      youtubeId: ytId,
      summary: lessonForm.summary.trim(),
      resources: isEditing
        ? allLessonsInCourse.find((l) => l.id === lessonForm.id)?.resources ||
          []
        : [],
    };

    const updatedWeeks = (activeCourse.weeks || []).map((w) => {
      if (isEditing) {
        return {
          ...w,
          lessons: (w.lessons || []).map((l) =>
            l.id === lessonObj.id ? lessonObj : l,
          ),
        };
      }
      if (w.id === weekIdToUse) {
        return { ...w, lessons: [...(w.lessons || []), lessonObj] };
      }
      return w;
    });

    try {
      await persistCourseUpdate({ ...activeCourse, weeks: updatedWeeks });
      setLessonForm({
        id: "",
        title: "",
        duration: "12 min",
        youtubeUrl: "",
        summary: "",
      });
      setActiveLessonId(lessonObj.id);
      showToast?.(isEditing ? "Lesson updated" : "Lesson added");
    } catch (err) {
      console.error(err);
      showToast?.("Could not save lesson.", "error");
    }
  };

  const handleDeleteLesson = async (weekId, lessonId) => {
    if (!activeCourse) return;
    if (!window.confirm("Delete this lesson?")) return;
    const updatedWeeks = (activeCourse.weeks || []).map((w) =>
      w.id === weekId
        ? { ...w, lessons: (w.lessons || []).filter((l) => l.id !== lessonId) }
        : w,
    );
    try {
      await persistCourseUpdate({ ...activeCourse, weeks: updatedWeeks });
      if (activeLessonId === lessonId) setActiveLessonId("");
      showToast?.("Lesson deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveResource = async (e) => {
    e.preventDefault();
    if (!activeCourse) return;
    const lessonIdToUse = targetLessonIdForRes || activeLesson?.id;
    if (!lessonIdToUse) {
      showToast?.("Select a lesson first.", "error");
      return;
    }
    if (!resourceForm.label.trim() || !resourceForm.url.trim()) return;

    const newRes = {
      label: resourceForm.label.trim(),
      url: resourceForm.url.trim(),
    };

    const updatedWeeks = (activeCourse.weeks || []).map((w) => ({
      ...w,
      lessons: (w.lessons || []).map((l) => {
        if (l.id !== lessonIdToUse) return l;
        const currentRes = Array.isArray(l.resources) ? [...l.resources] : [];
        if (resourceForm.index >= 0 && resourceForm.index < currentRes.length) {
          currentRes[resourceForm.index] = newRes;
        } else {
          currentRes.push(newRes);
        }
        return { ...l, resources: currentRes };
      }),
    }));

    try {
      await persistCourseUpdate({ ...activeCourse, weeks: updatedWeeks });
      setResourceForm({ index: -1, label: "", url: "" });
      showToast?.("Resource saved");
    } catch (err) {
      console.error(err);
      showToast?.("Failed to save resource.", "error");
    }
  };

  const handleDeleteResource = async (lessonId, resIdx) => {
    if (!activeCourse) return;
    const updatedWeeks = (activeCourse.weeks || []).map((w) => ({
      ...w,
      lessons: (w.lessons || []).map((l) => {
        if (l.id !== lessonId) return l;
        return {
          ...l,
          resources: (l.resources || []).filter((_, i) => i !== resIdx),
        };
      }),
    }));
    try {
      await persistCourseUpdate({ ...activeCourse, weeks: updatedWeeks });
      showToast?.("Resource deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleLock = async (lessonId) => {
    const nextVal = !weekLocks[lessonId];
    const nextLocks = { ...weekLocks, [lessonId]: nextVal };
    setWeekLocks(nextLocks);
    try {
      await setDoc(doc(db, "lms_settings", "weekLocks"), nextLocks);
      showToast?.(nextVal ? "Lesson locked" : "Lesson unlocked");
    } catch (err) {
      console.error(err);
    }
  };

  // --- Instructor Assignment & Capstone Publisher ---
  const handleSaveAssignment = async (e) => {
    e.preventDefault();
    if (!activeCourse || !assignmentForm.title.trim()) return;
    const isEditing = Boolean(assignmentForm.id);
    const nextItem = {
      id: assignmentForm.id || `assign_${Date.now()}`,
      title: assignmentForm.title.trim(),
      type: assignmentForm.type || "Assignment",
      weekLabel: assignmentForm.weekLabel.trim(),
      dueDate: assignmentForm.dueDate.trim(),
      instructions: assignmentForm.instructions.trim(),
      published: Boolean(assignmentForm.published),
    };

    const currentList = Array.isArray(activeCourse.assignments)
      ? activeCourse.assignments
      : [];
    const nextList = isEditing
      ? currentList.map((a) => (a.id === nextItem.id ? nextItem : a))
      : [...currentList, nextItem];

    try {
      await persistCourseUpdate({ ...activeCourse, assignments: nextList });
      setAssignmentForm({
        id: "",
        title: "",
        type: "Assignment",
        weekLabel: "",
        dueDate: "",
        instructions: "",
        published: true,
      });
      showToast?.(
        isEditing
          ? "Assignment updated"
          : nextItem.published
            ? "Assignment published!"
            : "Saved as draft",
      );
    } catch (err) {
      console.error(err);
      showToast?.("Failed to save assignment.", "error");
    }
  };

  const handleToggleAssignmentPublish = async (assignmentId) => {
    if (!activeCourse) return;
    const nextList = courseAssignments.map((a) =>
      a.id === assignmentId ? { ...a, published: a.published === false } : a,
    );
    try {
      await persistCourseUpdate({ ...activeCourse, assignments: nextList });
      showToast?.("Assignment visibility updated");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAssignment = async (assignmentId) => {
    if (!activeCourse) return;
    if (!window.confirm("Delete this assignment / capstone?")) return;
    const nextList = courseAssignments.filter((a) => a.id !== assignmentId);
    try {
      await persistCourseUpdate({ ...activeCourse, assignments: nextList });
      showToast?.("Assignment deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostAnnouncement = async (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    try {
      await addDoc(collection(db, "lms_announcements"), {
        cohortId: "all",
        cohortLabel: "All Cohorts",
        pinned: annPinned,
        title: annTitle.trim(),
        body: annBody.trim(),
        createdAt: serverTimestamp(),
      });
      setAnnTitle("");
      setAnnBody("");
      showToast?.("Announcement posted");
      await refreshCohortFeeds(
        studentDoc?.cohortId || "cohort-1",
        activeCourseId,
        isAdmin,
        user.email.toLowerCase(),
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleReplyQa = async (qaId) => {
    const replyText = (qaReplies[qaId] || "").trim();
    if (!replyText) return;
    try {
      await updateDoc(doc(db, "lms_qa", qaId), { reply: replyText });
      setQaItems((prev) =>
        prev.map((q) => (q.id === qaId ? { ...q, reply: replyText } : q)),
      );
      setQaReplies((prev) => ({ ...prev, [qaId]: "" }));
      showToast?.("Reply posted");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateSubmission = async (subId, nextStatus) => {
    const feedback = submissionFeedbacks[subId];
    try {
      const payload = { status: nextStatus };
      if (feedback !== undefined) payload.feedback = feedback;
      await updateDoc(doc(db, "lms_submissions", subId), payload);
      setSubmissions((prev) =>
        prev.map((s) => (s.id === subId ? { ...s, ...payload } : s)),
      );
      showToast?.("Submission review saved");
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangeStudentCohort = async (emailKey, newCohortId) => {
    try {
      await updateDoc(doc(db, "lms_students", emailKey), {
        cohortId: newCohortId,
      });
      setAllStudents((prev) =>
        prev.map((s) =>
          s.email === emailKey ? { ...s, cohortId: newCohortId } : s,
        ),
      );
      showToast?.("Student cohort updated");
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveStudent = async (emailKey) => {
    if (!window.confirm(`Remove ${emailKey} from the student roster?`)) return;
    try {
      await deleteDoc(doc(db, "lms_students", emailKey));
      setAllStudents((prev) => prev.filter((s) => s.email !== emailKey));
      showToast?.("Student removed");
    } catch (err) {
      console.error(err);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[70vh] bg-[#FAF7F2] flex flex-col items-center justify-center gap-4 px-6">
        <div className="relative flex items-center justify-center">
          <div className="w-14 h-14 rounded-full border-4 border-[#3E0067]/20 border-t-[#3E0067] animate-spin" />
          <img
            src="/assets/avvistra-mark.png"
            alt="Avvistra"
            className="w-7 h-7 object-contain absolute"
          />
        </div>
        <p className="text-[#3E0067] font-bold text-sm tracking-wide">
          Syncing your Avvistra LMS workspace...
        </p>
      </div>
    );
  }

  // --- Unauthenticated Editorial Split-Canvas Login ---
  if (!user) {
    return (
      <section className="min-h-screen bg-[#FAF7F2] py-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <button
            type="button"
            onClick={() => openPage?.("home")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3E0067] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Avvistra Home
          </button>

          <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border-2 border-[#181224] shadow-[8px_8px_0_#181224] bg-white">
            {/* Left White Panel */}
            <div className="p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <img
                  src="/assets/avvistra-wordmark-purple.png"
                  alt="Avvistra"
                  className="h-8 w-auto mb-8"
                />
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181224] tracking-tight mb-3">
                  Welcome back to class.
                </h1>
                <p className="text-[#181224]/70 text-sm sm:text-base leading-relaxed mb-8">
                  Sign in with the Gmail address registered to your Avvistra
                  cohort to access weekly lessons, quizzes, and deliverables.
                </p>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={signingIn}
                  className="w-full flex items-center justify-center gap-3 bg-[#3E0067] hover:bg-[#2d004d] text-white font-semibold py-3.5 px-6 rounded-xl transition cursor-pointer disabled:opacity-60"
                >
                  <span className="font-bold text-base">G</span>
                  <span>
                    {signingIn
                      ? "Connecting to Google..."
                      : "Continue with Google (Gmail)"}
                  </span>
                </button>
              </div>

              <div className="pt-8 mt-10 border-t border-[#181224]/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="text-[#181224]/60">
                  Not enrolled in a cohort yet?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    openPage?.("home");
                    setTimeout(() => scrollToSection?.("scholars"), 100);
                  }}
                  className="inline-flex items-center gap-1 font-bold text-[#3E0067] hover:underline"
                >
                  Reserve a Paid or Scholars seat
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Deep Purple Panel */}
            <div className="bg-[#3E0067] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div>
                <p className="text-[#FFCE1F] text-xs font-bold tracking-[0.2em] uppercase mb-3">
                  AVVISTRA
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight mb-8">
                  Practical SEO &amp; Creative Training, Built for Remote Work.
                </h2>

                <div className="rounded-2xl bg-white/5 border border-white/15 p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-white/80 font-medium">
                      Inside Your Workspace
                    </span>
                    <span className="text-[#FFCE1F] font-bold">
                      6-Week Track
                    </span>
                  </div>

                  {[
                    { num: "01", title: "Search Intent & Keyword Strategy" },
                    {
                      num: "02",
                      title: "On-Page Optimization & Content Briefs",
                    },
                    {
                      num: "03",
                      title: "Technical Audits, GA4 & Portfolio Prep",
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#FFCE1F] text-[#181224] font-extrabold text-xs flex items-center justify-center shrink-0">
                        {item.num}
                      </span>
                      <span className="text-sm font-medium text-white/95">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="italic text-sm text-white/85 leading-relaxed mb-2">
                  &ldquo;Practical, structured and easy to apply &mdash;
                  everything clicked once we started the live tasks.&rdquo;
                </p>
                <p className="text-xs font-bold text-[#FFCE1F]">
                  Ayobami Oshodi &bull; Avvistra Course Cohort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // --- Authenticated Student / Instructor Workspace ---
  return (
    <section className="min-h-screen bg-[#FAF7F2] py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Purple Banner with Full-Width Progress Bar */}
        <div className="rounded-3xl bg-[#3E0067] text-white p-6 sm:p-8 border-2 border-[#181224] shadow-[6px_6px_0_#FFCE1F]">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-extrabold">
                  {activeCourse?.badge || "Course Track"}
                </span>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-[#FFCE1F] text-xs font-bold">
                    <Shield className="w-3.5 h-3.5" />
                    Instructor Admin
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
                {activeCourse?.title || "Avvistra LMS"}
              </h1>
              <p className="text-white/80 text-sm mt-1">
                {activeCourse?.subtitle || "Practical Cohort Track"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 bg-white text-[#181224] text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full hover:bg-[#FFCE1F] transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out ({user.email})</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-[#FFCE1F] tracking-wider uppercase">
                COURSE PROGRESS &mdash; {progressPct}%
              </span>
              <span className="text-white/90">
                {completedCount} of {allLessonsInCourse.length} lessons
                completed
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#FFCE1F] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Course Selector + Main Workspace Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {courses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => selectCourse(course.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  course.id === activeCourse?.id
                    ? "bg-[#FFCE1F] text-[#181224] border-2 border-[#181224]"
                    : "bg-white text-[#181224] border border-[#181224]/20 hover:border-[#3E0067]"
                }`}
              >
                {course.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "lesson", label: "Lesson & Notes", icon: BookOpen },
              {
                id: "announcements",
                label: `Announcements (${announcements.length})`,
                icon: Megaphone,
              },
              {
                id: "qa",
                label: `Cohort Q&A (${qaItems.length})`,
                icon: MessageSquare,
              },
              {
                id: "assignments",
                label: `Assignments (${publishedAssignments.length})`,
                icon: FileText,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#3E0067] text-white"
                      : "bg-white text-[#181224] border border-[#181224]/15 hover:border-[#3E0067]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setActiveTab("admin")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === "admin"
                    ? "bg-[#3E0067] text-white"
                    : "bg-white text-[#181224] border border-[#181224]/15 hover:border-[#3E0067]"
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Instructor Console</span>
              </button>
            )}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar: Weekly Roadmap */}
          <aside className="lg:col-span-4 rounded-2xl border-2 border-[#181224] bg-white p-5 shadow-[4px_4px_0_#181224]">
            <h2 className="font-display text-lg font-extrabold text-[#181224] mb-4">
              Weekly Roadmap
            </h2>

            {!activeCourse?.weeks?.length ? (
              <p className="text-sm text-[#181224]/60">
                No weeks or lessons added yet.
              </p>
            ) : (
              <div className="space-y-5">
                {activeCourse.weeks.map((week) => (
                  <div key={week.id}>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067] mb-2">
                      {week.title}
                    </p>
                    <div className="space-y-2">
                      {(week.lessons || []).map((lesson) => {
                        const isSelected = activeLesson?.id === lesson.id;
                        const isCompleted = Boolean(
                          completedLessonsMap[lesson.id],
                        );
                        const isLocked =
                          Boolean(weekLocks[lesson.id]) && !isAdmin;
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => selectLesson(lesson)}
                            className={`w-full text-left px-3.5 py-3 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? "bg-[#3E0067] text-white border-[#3E0067]"
                                : "bg-[#FAF7F2] text-[#181224] border-[#181224]/15 hover:border-[#3E0067]"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-bold truncate">
                                {lesson.title}
                              </p>
                              <p
                                className={`text-xs flex items-center gap-1 mt-0.5 ${
                                  isSelected
                                    ? "text-white/75"
                                    : "text-[#181224]/60"
                                }`}
                              >
                                <Clock className="w-3 h-3" />
                                {lesson.duration}
                              </p>
                            </div>
                            {isLocked ? (
                              <Lock className="w-4 h-4 shrink-0 opacity-70" />
                            ) : isCompleted ? (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  isSelected
                                    ? "text-[#FFCE1F]"
                                    : "text-emerald-600"
                                }`}
                              />
                            ) : (
                              <PlayCircle className="w-4 h-4 shrink-0 opacity-70" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>

          {/* Right Main Workspace */}
          <div className="lg:col-span-8 space-y-6">
            {/* TAB 1: LESSON & NOTES */}
            {activeTab === "lesson" && (
              <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-6">
                {!activeLesson ? (
                  <div className="py-10 text-center space-y-2">
                    <p className="font-display text-lg font-bold text-[#181224]">
                      No lessons published in this course yet.
                    </p>
                    <p className="text-sm text-[#181224]/60">
                      {isAdmin
                        ? "Open Instructor Console to add weeks, videos, and resources."
                        : "Check back soon once your instructor publishes Week 1."}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#181224]">
                        {activeLesson.title}
                      </h2>
                      <button
                        type="button"
                        onClick={handleToggleComplete}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                          completedLessonsMap[activeLesson.id]
                            ? "bg-emerald-600 text-white border-emerald-700"
                            : engagedLessonsMap[activeLesson.id]
                              ? "bg-[#FFCE1F] text-[#181224] border-[#181224]"
                              : "bg-white text-[#181224]/60 border-[#181224]/25"
                        }`}
                      >
                        {completedLessonsMap[activeLesson.id] ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Completed</span>
                          </>
                        ) : engagedLessonsMap[activeLesson.id] ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Mark Complete</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>Mark Complete</span>
                          </>
                        )}
                      </button>
                    </div>

                    {!completedLessonsMap[activeLesson.id] &&
                      !engagedLessonsMap[activeLesson.id] && (
                        <p className="text-xs text-[#3E0067] bg-[#3E0067]/5 border border-[#3E0067]/15 rounded-xl px-3.5 py-2">
                          Watch the video to the end or open a lesson resource
                          below to unlock lesson completion.
                        </p>
                      )}

                    {activeLesson.youtubeId && (
                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-[#181224]/20">
                        <div
                          id="avvistra-yt-player"
                          className="w-full h-full"
                        />
                      </div>
                    )}

                    {activeLesson.summary && (
                      <p className="text-sm sm:text-base text-[#181224]/80 leading-relaxed">
                        {activeLesson.summary}
                      </p>
                    )}

                    {Array.isArray(activeLesson.resources) &&
                      activeLesson.resources.length > 0 && (
                        <div className="space-y-2">
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                            Lesson Resources
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {activeLesson.resources.map((res, idx) => (
                              <a
                                key={`${res.url}-${idx}`}
                                href={res.url}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() =>
                                  markLessonEngaged(activeLesson.id)
                                }
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#181224]/20 text-xs sm:text-sm font-semibold text-[#3E0067] hover:bg-[#FFCE1F]/25 transition"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>{res.label}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Quick Knowledge Check */}
                    {activeLesson.quiz && (
                      <div className="rounded-2xl bg-[#3E0067]/5 border border-[#3E0067]/15 p-5 space-y-3">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                          Quick Knowledge Check
                        </p>
                        <p className="font-bold text-sm sm:text-base text-[#181224]">
                          {activeLesson.quiz.question}
                        </p>
                        <div className="space-y-2">
                          {activeLesson.quiz.options.map((opt, idx) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSelectedQuizOption(idx)}
                              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition cursor-pointer ${
                                selectedQuizOption === idx
                                  ? "bg-[#3E0067] text-white border-[#3E0067]"
                                  : "bg-white text-[#181224] border-[#181224]/15 hover:border-[#3E0067]"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={handleCheckQuiz}
                            disabled={selectedQuizOption === null}
                            className="px-4 py-2 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-bold disabled:opacity-50 cursor-pointer"
                          >
                            Check Answer
                          </button>
                          {quizFeedback && (
                            <span className="text-xs font-semibold text-[#3E0067]">
                              {quizFeedback}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Personal Study Notes */}
                    <div className="pt-2 border-t border-[#181224]/10 space-y-3">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                        Personal Study Notes
                      </p>
                      <textarea
                        rows={3}
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder="Write key takeaways or questions from this lesson..."
                        className="w-full rounded-xl border-2 border-[#181224]/20 focus:border-[#3E0067] outline-none p-3 text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleSaveNote}
                        disabled={savingNote}
                        className="px-5 py-2.5 rounded-full bg-[#3E0067] text-white text-xs sm:text-sm font-bold hover:bg-[#2d004d] transition cursor-pointer disabled:opacity-60"
                      >
                        {savingNote ? "Saving..." : "Save Note"}
                      </button>

                      {savedNotesForLesson.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <p className="text-xs font-bold text-[#181224]/60">
                            Saved Notes ({savedNotesForLesson.length})
                          </p>
                          {savedNotesForLesson.map((note) => (
                            <div
                              key={note.id}
                              className="rounded-xl bg-[#FAF7F2] border border-[#181224]/15 p-3 flex items-start justify-between gap-3"
                            >
                              <div>
                                <p className="text-sm text-[#181224] whitespace-pre-wrap">
                                  {note.text}
                                </p>
                                {note.createdAt && (
                                  <p className="text-[11px] text-[#181224]/50 mt-1">
                                    {note.createdAt}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteNote(note.id)}
                                className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                                title="Delete note"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 2: ANNOUNCEMENTS */}
            {activeTab === "announcements" && (
              <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-4">
                <h2 className="font-display text-xl font-extrabold text-[#181224]">
                  Cohort Announcements
                </h2>
                {announcements.length === 0 ? (
                  <p className="text-sm text-[#181224]/60">
                    No announcements posted yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {announcements.map((ann) => (
                      <div
                        key={ann.id}
                        className="rounded-xl border border-[#181224]/15 bg-[#FAF7F2] p-4"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-sm sm:text-base text-[#181224]">
                            {ann.title}
                          </h3>
                          {ann.pinned && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFCE1F] text-[#181224] text-[11px] font-bold">
                              Pinned
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#181224]/80">{ann.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: COHORT Q&A */}
            {activeTab === "qa" && (
              <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-5">
                <h2 className="font-display text-xl font-extrabold text-[#181224]">
                  Cohort Q&amp;A
                </h2>

                <form onSubmit={handleAskQuestion} className="flex gap-2">
                  <input
                    type="text"
                    value={qaQuestion}
                    onChange={(e) => setQaQuestion(e.target.value)}
                    placeholder="Ask a question about this week's lesson..."
                    className="flex-1 rounded-full border border-[#181224]/25 px-4 py-2.5 text-sm outline-none focus:border-[#3E0067]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#3E0067] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Ask</span>
                  </button>
                </form>

                {qaItems.length === 0 ? (
                  <p className="text-sm text-[#181224]/60">
                    No questions yet. Start the discussion above!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {qaItems.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#181224]/15 bg-[#FAF7F2] p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#3E0067]">
                              {item.studentName} &bull; {item.module}
                            </p>
                            <p className="text-sm font-semibold text-[#181224] mt-1">
                              {item.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleUpvoteQa(item)}
                            className="px-2.5 py-1 rounded-full bg-white border border-[#181224]/20 text-xs font-bold text-[#181224] cursor-pointer"
                          >
                            ▲ {item.upvotes || 0}
                          </button>
                        </div>

                        {item.reply && (
                          <div className="rounded-lg bg-white border border-[#3E0067]/20 p-3 text-xs sm:text-sm text-[#181224]/85">
                            <span className="font-bold text-[#3E0067]">
                              Instructor Reply:{" "}
                            </span>
                            {item.reply}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: GATED ASSIGNMENTS & CAPSTONES */}
            {activeTab === "assignments" && (
              <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#181224]">
                      Assignment &amp; Capstone Submissions
                    </h2>
                    <p className="text-xs sm:text-sm text-[#181224]/65 mt-0.5">
                      Submissions are only enabled for published assignments or
                      capstones in this course.
                    </p>
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("admin")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Publish / Manage Assignments</span>
                    </button>
                  )}
                </div>

                {publishedAssignments.length === 0 ? (
                  <div className="rounded-2xl bg-[#FAF7F2] border border-[#181224]/15 p-8 text-center space-y-3">
                    <FileText className="w-8 h-8 text-[#3E0067]/60 mx-auto" />
                    <p className="font-bold text-sm sm:text-base text-[#181224]">
                      No assignments or capstones have been published yet.
                    </p>
                    <p className="text-xs sm:text-sm text-[#181224]/65 max-w-md mx-auto">
                      Submission links will appear here once your instructor
                      publishes an assignment or capstone for{" "}
                      <span className="font-semibold">
                        {activeCourse?.title}
                      </span>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {publishedAssignments.map((assignment) => {
                      const mySubs = submissions.filter(
                        (s) =>
                          s.assignmentId === assignment.id &&
                          s.studentEmail === user.email?.toLowerCase(),
                      );

                      return (
                        <div
                          key={assignment.id}
                          className="rounded-2xl border border-[#181224]/20 bg-[#FAF7F2] p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FFCE1F] text-[#181224] text-[11px] font-extrabold">
                                  {assignment.type || "Assignment"}
                                </span>
                                {assignment.weekLabel && (
                                  <span className="text-xs font-bold text-[#3E0067]">
                                    {assignment.weekLabel}
                                  </span>
                                )}
                                {assignment.dueDate && (
                                  <span className="text-xs text-[#181224]/60">
                                    Due: {assignment.dueDate}
                                  </span>
                                )}
                              </div>
                              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#181224]">
                                {assignment.title}
                              </h3>
                              {assignment.instructions && (
                                <p className="text-xs sm:text-sm text-[#181224]/80 mt-1">
                                  {assignment.instructions}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <input
                              type="url"
                              value={assignmentUrls[assignment.id] || ""}
                              onChange={(e) =>
                                setAssignmentUrls((prev) => ({
                                  ...prev,
                                  [assignment.id]: e.target.value,
                                }))
                              }
                              placeholder="Paste Google Doc, Notion, or live project URL..."
                              className="flex-1 min-w-[220px] rounded-full bg-white border border-[#181224]/25 px-4 py-2.5 text-sm outline-none focus:border-[#3E0067]"
                            />
                            <button
                              type="button"
                              onClick={() => handleSubmitAssignment(assignment)}
                              disabled={
                                submittingAssignmentId === assignment.id
                              }
                              className="px-5 py-2.5 rounded-full bg-[#FFCE1F] text-[#181224] text-xs sm:text-sm font-bold hover:brightness-95 transition cursor-pointer disabled:opacity-60"
                            >
                              {submittingAssignmentId === assignment.id
                                ? "Submitting..."
                                : "Submit Work"}
                            </button>
                          </div>

                          {mySubs.length > 0 && (
                            <div className="space-y-2 pt-2 border-t border-[#181224]/10">
                              <p className="text-xs font-bold text-[#181224]/60">
                                Your Submissions
                              </p>
                              {mySubs.map((sub) => (
                                <div
                                  key={sub.id}
                                  className="rounded-xl bg-white border border-[#181224]/15 p-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                                >
                                  <a
                                    href={sub.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 font-semibold text-[#3E0067] hover:underline truncate max-w-xs sm:max-w-md"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">{sub.url}</span>
                                  </a>
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                      sub.status === "Approved"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : sub.status === "Needs Revision"
                                          ? "bg-rose-100 text-rose-800"
                                          : "bg-amber-100 text-amber-800"
                                    }`}
                                  >
                                    {sub.status}
                                  </span>
                                  {sub.feedback && (
                                    <p className="w-full text-xs text-[#181224]/75 mt-1">
                                      <span className="font-bold">
                                        Feedback:{" "}
                                      </span>
                                      {sub.feedback}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: INSTRUCTOR CONSOLE */}
            {activeTab === "admin" && isAdmin && (
              <div className="space-y-6">
                {/* 1. Course, Week, Lesson & Resource Manager */}
                <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-extrabold text-[#181224]">
                      Course &amp; Curriculum Manager
                    </h2>
                    {activeCourse && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCourse(!editingCourse);
                            setEditCourseTitle(activeCourse.title);
                            setEditCourseSubtitle(activeCourse.subtitle || "");
                            setEditCourseBadge(activeCourse.badge || "");
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#181224]/25 text-xs font-bold cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Course</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCourse(activeCourse.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Course</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {editingCourse && activeCourse && (
                    <div className="rounded-xl bg-[#FAF7F2] border border-[#181224]/20 p-4 space-y-3">
                      <p className="text-xs font-bold uppercase text-[#3E0067]">
                        Edit Selected Course
                      </p>
                      <div className="grid sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={editCourseTitle}
                          onChange={(e) => setEditCourseTitle(e.target.value)}
                          placeholder="Course Title"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="text"
                          value={editCourseSubtitle}
                          onChange={(e) =>
                            setEditCourseSubtitle(e.target.value)
                          }
                          placeholder="Subtitle"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="text"
                          value={editCourseBadge}
                          onChange={(e) => setEditCourseBadge(e.target.value)}
                          placeholder="Badge"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleSaveCourseEdit}
                          className="px-4 py-1.5 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                        >
                          Save Course Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCourse(false)}
                          className="px-4 py-1.5 rounded-full border border-[#181224]/20 text-xs font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Create New Course (Starts Empty) */}
                  <form
                    onSubmit={handleCreateCourse}
                    className="rounded-xl bg-[#FAF7F2] border border-[#181224]/15 p-4 space-y-3"
                  >
                    <p className="text-xs font-extrabold uppercase text-[#3E0067]">
                      Create New Course (Starts Empty)
                    </p>
                    <div className="grid sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newCourseTitle}
                        onChange={(e) => setNewCourseTitle(e.target.value)}
                        placeholder="Course Title (e.g. Digital Course)"
                        className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                      />
                      <input
                        type="text"
                        value={newCourseSubtitle}
                        onChange={(e) => setNewCourseSubtitle(e.target.value)}
                        placeholder="Subtitle"
                        className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                      />
                      <input
                        type="text"
                        value={newCourseBadge}
                        onChange={(e) => setNewCourseBadge(e.target.value)}
                        placeholder="Badge (e.g. New Track)"
                        className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Create Course</span>
                    </button>
                  </form>

                  {/* Add Week */}
                  {activeCourse && (
                    <form onSubmit={handleAddWeek} className="flex gap-2">
                      <input
                        type="text"
                        value={newWeekTitle}
                        onChange={(e) => setNewWeekTitle(e.target.value)}
                        placeholder="New Week Title (e.g. WEEK 1: FOUNDATIONS)"
                        className="flex-1 rounded-xl border border-[#181224]/25 px-3 py-2 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-bold cursor-pointer"
                      >
                        + Add Week
                      </button>
                    </form>
                  )}

                  {/* Add / Edit Lesson */}
                  {activeCourse && (
                    <form
                      onSubmit={handleSaveLesson}
                      className="rounded-xl bg-[#FAF7F2] border border-[#181224]/15 p-4 space-y-3"
                    >
                      <p className="text-xs font-extrabold uppercase text-[#3E0067]">
                        {lessonForm.id ? "Edit Lesson" : "Add Lesson / Video"}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {!lessonForm.id && (
                          <select
                            value={
                              targetWeekId || activeCourse.weeks?.[0]?.id || ""
                            }
                            onChange={(e) => setTargetWeekId(e.target.value)}
                            className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                          >
                            <option value="">Select Week...</option>
                            {(activeCourse.weeks || []).map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.title}
                              </option>
                            ))}
                          </select>
                        )}
                        <input
                          type="text"
                          value={lessonForm.title}
                          onChange={(e) =>
                            setLessonForm((p) => ({
                              ...p,
                              title: e.target.value,
                            }))
                          }
                          placeholder="Lesson Title"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="text"
                          value={lessonForm.duration}
                          onChange={(e) =>
                            setLessonForm((p) => ({
                              ...p,
                              duration: e.target.value,
                            }))
                          }
                          placeholder="Duration (e.g. 14 min)"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="text"
                          value={lessonForm.youtubeUrl}
                          onChange={(e) =>
                            setLessonForm((p) => ({
                              ...p,
                              youtubeUrl: e.target.value,
                            }))
                          }
                          placeholder="YouTube URL or Video ID"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={lessonForm.summary}
                        onChange={(e) =>
                          setLessonForm((p) => ({
                            ...p,
                            summary: e.target.value,
                          }))
                        }
                        placeholder="Lesson summary..."
                        className="w-full rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                        >
                          {lessonForm.id ? "Update Lesson" : "Add Lesson"}
                        </button>
                        {lessonForm.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setLessonForm({
                                id: "",
                                title: "",
                                duration: "12 min",
                                youtubeUrl: "",
                                summary: "",
                              })
                            }
                            className="px-4 py-2 rounded-full border border-[#181224]/20 text-xs font-bold cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  )}

                  {/* Add / Edit Resource */}
                  {activeCourse && allLessonsInCourse.length > 0 && (
                    <form
                      onSubmit={handleSaveResource}
                      className="rounded-xl bg-[#FAF7F2] border border-[#181224]/15 p-4 space-y-3"
                    >
                      <p className="text-xs font-extrabold uppercase text-[#3E0067]">
                        {resourceForm.index >= 0
                          ? "Edit Resource"
                          : "Attach Resource to Lesson"}
                      </p>
                      <div className="grid sm:grid-cols-3 gap-2">
                        <select
                          value={targetLessonIdForRes || activeLesson?.id || ""}
                          onChange={(e) =>
                            setTargetLessonIdForRes(e.target.value)
                          }
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        >
                          {allLessonsInCourse.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.title}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={resourceForm.label}
                          onChange={(e) =>
                            setResourceForm((p) => ({
                              ...p,
                              label: e.target.value,
                            }))
                          }
                          placeholder="Resource Label (e.g. SEO Checklist)"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="url"
                          value={resourceForm.url}
                          onChange={(e) =>
                            setResourceForm((p) => ({
                              ...p,
                              url: e.target.value,
                            }))
                          }
                          placeholder="https://..."
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                      >
                        {resourceForm.index >= 0
                          ? "Update Resource"
                          : "+ Add Resource"}
                      </button>
                    </form>
                  )}

                  {/* Existing Weeks, Lessons, Locks & Resources Tree */}
                  {activeCourse?.weeks?.length > 0 && (
                    <div className="space-y-4">
                      {activeCourse.weeks.map((week) => (
                        <div
                          key={week.id}
                          className="rounded-xl border border-[#181224]/15 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            {editingWeekId === week.id ? (
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  type="text"
                                  value={editWeekTitle}
                                  onChange={(e) =>
                                    setEditWeekTitle(e.target.value)
                                  }
                                  className="flex-1 rounded-lg border px-2.5 py-1 text-sm"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveWeekEdit(week.id)}
                                  className="px-3 py-1 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            ) : (
                              <p className="text-sm font-extrabold text-[#3E0067]">
                                {week.title}
                              </p>
                            )}
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingWeekId(week.id);
                                  setEditWeekTitle(week.title);
                                }}
                                className="text-xs font-bold text-[#181224]/70 hover:text-[#3E0067] cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteWeek(week.id)}
                                className="text-xs font-bold text-rose-600 cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>

                          {(week.lessons || []).map((lesson) => (
                            <div
                              key={lesson.id}
                              className="rounded-lg bg-[#FAF7F2] p-3 space-y-2"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs sm:text-sm font-bold text-[#181224]">
                                  {lesson.title} ({lesson.duration})
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleLock(lesson.id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#181224]/20 text-[11px] font-bold cursor-pointer"
                                  >
                                    {weekLocks[lesson.id] ? (
                                      <>
                                        <Lock className="w-3 h-3 text-rose-600" />
                                        <span>Locked</span>
                                      </>
                                    ) : (
                                      <>
                                        <Unlock className="w-3 h-3 text-emerald-600" />
                                        <span>Open</span>
                                      </>
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setLessonForm({
                                        id: lesson.id,
                                        title: lesson.title,
                                        duration: lesson.duration || "",
                                        youtubeUrl: lesson.youtubeId || "",
                                        summary: lesson.summary || "",
                                      })
                                    }
                                    className="text-xs font-bold text-[#3E0067] cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteLesson(week.id, lesson.id)
                                    }
                                    className="text-xs font-bold text-rose-600 cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>

                              {Array.isArray(lesson.resources) &&
                                lesson.resources.length > 0 && (
                                  <div className="flex flex-wrap gap-2">
                                    {lesson.resources.map((res, rIdx) => (
                                      <div
                                        key={`${res.label}-${rIdx}`}
                                        className="inline-flex items-center gap-2 bg-white border border-[#181224]/15 rounded-lg px-2.5 py-1 text-xs"
                                      >
                                        <span>{res.label}</span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setTargetLessonIdForRes(lesson.id);
                                            setResourceForm({
                                              index: rIdx,
                                              label: res.label,
                                              url: res.url,
                                            });
                                          }}
                                          className="text-[#3E0067] font-bold cursor-pointer"
                                        >
                                          Edit
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleDeleteResource(
                                              lesson.id,
                                              rIdx,
                                            )
                                          }
                                          className="text-rose-600 font-bold cursor-pointer"
                                        >
                                          ×
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Assignment & Capstone Publisher */}
                {activeCourse && (
                  <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-5">
                    <h2 className="font-display text-xl font-extrabold text-[#181224]">
                      Assignment &amp; Capstone Publisher ({activeCourse.title})
                    </h2>

                    <form
                      onSubmit={handleSaveAssignment}
                      className="rounded-xl bg-[#FAF7F2] border border-[#181224]/15 p-4 space-y-3"
                    >
                      <p className="text-xs font-extrabold uppercase text-[#3E0067]">
                        {assignmentForm.id
                          ? "Edit Assignment / Capstone"
                          : "Publish New Assignment or Capstone"}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={assignmentForm.title}
                          onChange={(e) =>
                            setAssignmentForm((p) => ({
                              ...p,
                              title: e.target.value,
                            }))
                          }
                          placeholder="Assignment / Capstone Title"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <select
                          value={assignmentForm.type}
                          onChange={(e) =>
                            setAssignmentForm((p) => ({
                              ...p,
                              type: e.target.value,
                            }))
                          }
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        >
                          <option value="Assignment">Assignment</option>
                          <option value="Capstone">Capstone</option>
                        </select>
                        <input
                          type="text"
                          value={assignmentForm.weekLabel}
                          onChange={(e) =>
                            setAssignmentForm((p) => ({
                              ...p,
                              weekLabel: e.target.value,
                            }))
                          }
                          placeholder="Week / Module Label (optional)"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                        <input
                          type="text"
                          value={assignmentForm.dueDate}
                          onChange={(e) =>
                            setAssignmentForm((p) => ({
                              ...p,
                              dueDate: e.target.value,
                            }))
                          }
                          placeholder="Due Date (optional, e.g. Dec 20)"
                          className="rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={assignmentForm.instructions}
                        onChange={(e) =>
                          setAssignmentForm((p) => ({
                            ...p,
                            instructions: e.target.value,
                          }))
                        }
                        placeholder="Instructions for students..."
                        className="w-full rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                      />
                      <label className="flex items-center gap-2 text-xs font-bold text-[#181224]">
                        <input
                          type="checkbox"
                          checked={assignmentForm.published}
                          onChange={(e) =>
                            setAssignmentForm((p) => ({
                              ...p,
                              published: e.target.checked,
                            }))
                          }
                        />
                        Publish immediately (students can submit links)
                      </label>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                        >
                          {assignmentForm.id
                            ? "Update Assignment"
                            : "Save Assignment"}
                        </button>
                        {assignmentForm.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setAssignmentForm({
                                id: "",
                                title: "",
                                type: "Assignment",
                                weekLabel: "",
                                dueDate: "",
                                instructions: "",
                                published: true,
                              })
                            }
                            className="px-4 py-2 rounded-full border border-[#181224]/20 text-xs font-bold cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>

                    {courseAssignments.length > 0 && (
                      <div className="space-y-2">
                        {courseAssignments.map((a) => (
                          <div
                            key={a.id}
                            className="rounded-xl border border-[#181224]/15 bg-[#FAF7F2] p-3 flex flex-wrap items-center justify-between gap-2"
                          >
                            <div>
                              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#FFCE1F] text-[#181224] mr-2">
                                {a.type}
                              </span>
                              <span className="text-sm font-bold text-[#181224]">
                                {a.title}
                              </span>
                              <span className="ml-2 text-xs text-[#181224]/60">
                                {a.published !== false
                                  ? "• Published"
                                  : "• Draft (Hidden)"}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleAssignmentPublish(a.id)
                                }
                                className="px-3 py-1 rounded-full bg-white border border-[#181224]/20 cursor-pointer"
                              >
                                {a.published !== false
                                  ? "Unpublish"
                                  : "Publish"}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setAssignmentForm({
                                    id: a.id,
                                    title: a.title,
                                    type: a.type || "Assignment",
                                    weekLabel: a.weekLabel || "",
                                    dueDate: a.dueDate || "",
                                    instructions: a.instructions || "",
                                    published: a.published !== false,
                                  })
                                }
                                className="text-[#3E0067] cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteAssignment(a.id)}
                                className="text-rose-600 cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Post Announcement & Reply to Q&A */}
                <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-5">
                  <h2 className="font-display text-xl font-extrabold text-[#181224]">
                    Announcements &amp; Q&amp;A Moderation
                  </h2>
                  <form
                    onSubmit={handlePostAnnouncement}
                    className="space-y-3 rounded-xl bg-[#FAF7F2] p-4 border border-[#181224]/15"
                  >
                    <input
                      type="text"
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder="Announcement Title"
                      className="w-full rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                    />
                    <textarea
                      rows={2}
                      value={annBody}
                      onChange={(e) => setAnnBody(e.target.value)}
                      placeholder="Write cohort announcement..."
                      className="w-full rounded-xl border border-[#181224]/25 px-3 py-2 text-sm bg-white"
                    />
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-xs font-bold">
                        <input
                          type="checkbox"
                          checked={annPinned}
                          onChange={(e) => setAnnPinned(e.target.checked)}
                        />
                        Pin announcement
                      </label>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-full bg-[#3E0067] text-white text-xs font-bold cursor-pointer"
                      >
                        Post Announcement
                      </button>
                    </div>
                  </form>

                  {qaItems.filter((q) => !q.reply).length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase text-[#3E0067]">
                        Unanswered Questions
                      </p>
                      {qaItems
                        .filter((q) => !q.reply)
                        .map((q) => (
                          <div
                            key={q.id}
                            className="rounded-xl border border-[#181224]/15 p-3 space-y-2"
                          >
                            <p className="text-xs font-bold">
                              {q.studentName}: {q.question}
                            </p>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={qaReplies[q.id] || ""}
                                onChange={(e) =>
                                  setQaReplies((p) => ({
                                    ...p,
                                    [q.id]: e.target.value,
                                  }))
                                }
                                placeholder="Write instructor reply..."
                                className="flex-1 rounded-full border border-[#181224]/20 px-3 py-1.5 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => handleReplyQa(q.id)}
                                className="px-3.5 py-1.5 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-bold cursor-pointer"
                              >
                                Reply
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* 4. Review Student Submissions */}
                <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-4">
                  <h2 className="font-display text-xl font-extrabold text-[#181224]">
                    Student Submissions Review
                  </h2>
                  {submissions.length === 0 ? (
                    <p className="text-sm text-[#181224]/60">
                      No submissions for this course yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {submissions.map((sub) => (
                        <div
                          key={sub.id}
                          className="rounded-xl border border-[#181224]/15 bg-[#FAF7F2] p-4 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-xs font-extrabold text-[#3E0067]">
                                {sub.assignmentTitle || sub.moduleLabel}
                              </p>
                              <p className="text-xs text-[#181224]/70">
                                {sub.studentName} ({sub.studentEmail})
                              </p>
                            </div>
                            <a
                              href={sub.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#3E0067] underline"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Open Submission
                            </a>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <input
                              type="text"
                              value={
                                submissionFeedbacks[sub.id] ??
                                sub.feedback ??
                                ""
                              }
                              onChange={(e) =>
                                setSubmissionFeedbacks((p) => ({
                                  ...p,
                                  [sub.id]: e.target.value,
                                }))
                              }
                              placeholder="Instructor feedback..."
                              className="flex-1 min-w-[180px] rounded-full border border-[#181224]/20 bg-white px-3 py-1.5 text-xs"
                            />
                            <select
                              value={sub.status}
                              onChange={(e) =>
                                handleUpdateSubmission(sub.id, e.target.value)
                              }
                              className="rounded-full border border-[#181224]/20 bg-white px-3 py-1.5 text-xs font-bold"
                            >
                              <option value="Pending Review">
                                Pending Review
                              </option>
                              <option value="Approved">Approved</option>
                              <option value="Needs Revision">
                                Needs Revision
                              </option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. All Students Roster */}
                <div className="rounded-2xl border-2 border-[#181224] bg-white p-6 shadow-[4px_4px_0_#181224] space-y-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#3E0067]" />
                    <h2 className="font-display text-xl font-extrabold text-[#181224]">
                      All Students ({allStudents.length})
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#181224]/15 text-[#181224]/60">
                          <th className="py-2 pr-3">Name</th>
                          <th className="py-2 pr-3">Email</th>
                          <th className="py-2 pr-3">Cohort</th>
                          <th className="py-2 pr-3">Progress</th>
                          <th className="py-2">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#181224]/10">
                        {allStudents.map((st) => {
                          const doneCount = allLessonsInCourse.filter((l) =>
                            Boolean(st.completedLessons?.[l.id]),
                          ).length;
                          return (
                            <tr key={st.email}>
                              <td className="py-2.5 pr-3 font-bold">
                                {st.name}
                              </td>
                              <td className="py-2.5 pr-3 text-[#181224]/75">
                                {st.email}
                              </td>
                              <td className="py-2.5 pr-3">
                                <select
                                  value={st.cohortId || "cohort-1"}
                                  onChange={(e) =>
                                    handleChangeStudentCohort(
                                      st.email,
                                      e.target.value,
                                    )
                                  }
                                  className="rounded-lg border border-[#181224]/20 px-2 py-1 text-xs bg-[#FAF7F2]"
                                >
                                  {INITIAL_COHORTS.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="py-2.5 pr-3 font-semibold">
                                {doneCount}/{allLessonsInCourse.length}
                              </td>
                              <td className="py-2.5">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveStudent(st.email)}
                                  className="text-rose-600 font-bold hover:underline cursor-pointer"
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
