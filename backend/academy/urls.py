from rest_framework.routers import DefaultRouter
from django.conf import settings
from django.conf.urls.static import static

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

urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)