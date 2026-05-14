from rest_framework.routers import DefaultRouter

from .views import (
    StudentViewSet,
    InstructorViewSet,
    VehicleViewSet,
    CourseViewSet,
    EnrollmentViewSet,
    LessonViewSet
)

router = DefaultRouter()

router.register(r'students', StudentViewSet)

router.register(r'instructors', InstructorViewSet)

router.register(r'vehicles', VehicleViewSet)

router.register(r'courses', CourseViewSet)

router.register(r'enrollments', EnrollmentViewSet)

router.register(r'lessons', LessonViewSet)

urlpatterns = router.urls