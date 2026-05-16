from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response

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

    @action(
        detail=True,
        methods=['post']
    )
    def upload_picture(self, request, pk=None):

        student = self.get_object()

        profile_picture = request.FILES.get(
            'profile_picture'
        )

        if not profile_picture:

            return Response(
                {
                    'error': 'No image provided'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        allowed_types = [
            'image/jpeg',
            'image/png',
            'image/jpg'
        ]

        if profile_picture.content_type not in allowed_types:

            return Response(
                {
                    'error': 'Invalid image type'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        max_size = 5 * 1024 * 1024

        if profile_picture.size > max_size:

            return Response(
                {
                    'error': 'Image too large'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        student.profile_picture = profile_picture

        student.save()

        serializer = StudentSerializer(student)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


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