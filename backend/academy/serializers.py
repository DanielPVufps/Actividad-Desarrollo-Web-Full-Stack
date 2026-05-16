from rest_framework import serializers

from .models import (
    Student,
    Instructor,
    Vehicle,
    Course,
    Enrollment,
    Lesson
)


class StudentSerializer(serializers.ModelSerializer):

    profile_picture = serializers.ImageField(
        required=False
    )

    class Meta:
        model = Student
        fields = '__all__'


class StudentPictureSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = ['id', 'profile_picture']


class InstructorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Instructor
        fields = '__all__'


class VehicleSerializer(serializers.ModelSerializer):

    class Meta:
        model = Vehicle
        fields = '__all__'


class CourseSerializer(serializers.ModelSerializer):

    class Meta:
        model = Course
        fields = '__all__'

    def validate_duration_hours(self, value):

        if value <= 0:
            raise serializers.ValidationError(
                "Duration must be greater than 0"
            )

        return value

    def validate_price(self, value):

        if value < 0:
            raise serializers.ValidationError(
                "Price cannot be negative"
            )

        return value

    def validate_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Name cannot be empty"
            )

        return value


class EnrollmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Enrollment
        fields = '__all__'


class LessonSerializer(serializers.ModelSerializer):

    class Meta:
        model = Lesson
        fields = '__all__'