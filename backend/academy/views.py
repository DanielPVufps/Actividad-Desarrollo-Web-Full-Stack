from rest_framework import viewsets

from .models import (
    Student,
    Instructor,
    Vehicle,
    Course,
    Enrollment,
    Lesson
)

from .serializers import (
    StudentSerializer,
    InstructorSerializer,
    VehicleSerializer,
    CourseSerializer,
    EnrollmentSerializer,
    LessonSerializer
)


class StudentViewSet(viewsets.ModelViewSet):

    queryset = Student.objects.all()

    serializer_class = StudentSerializer

    search_fields = [
        'first_name',
        'last_name',
        'email'
    ]

    ordering_fields = [
        'created_at',
        'first_name',
        'last_name'
    ]


class InstructorViewSet(viewsets.ModelViewSet):

    queryset = Instructor.objects.all()

    serializer_class = InstructorSerializer


class VehicleViewSet(viewsets.ModelViewSet):

    queryset = Vehicle.objects.all()

    serializer_class = VehicleSerializer


class CourseViewSet(viewsets.ModelViewSet):

    queryset = Course.objects.all()

    serializer_class = CourseSerializer

    filterset_fields = [
        'level',
        'is_active'
    ]

    search_fields = [
        'name',
        'description'
    ]

    ordering_fields = [
        'price',
        'duration_hours',
        'created_at'
    ]


class EnrollmentViewSet(viewsets.ModelViewSet):

    queryset = Enrollment.objects.all()

    serializer_class = EnrollmentSerializer


class LessonViewSet(viewsets.ModelViewSet):

    queryset = Lesson.objects.all()

    serializer_class = LessonSerializer