from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Project, Achievement, Resume, ContactMessage
from .serializers import (
    ProjectSerializer,
    AchievementSerializer,
    ResumeSerializer,
    ContactMessageSerializer,
)


class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Project.objects.filter(is_published=True)


class AchievementListView(generics.ListAPIView):
    serializer_class = AchievementSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Achievement.objects.filter(is_published=True)


class ResumeListView(generics.ListAPIView):
    serializer_class = ResumeSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Resume.objects.filter(is_active=True)


class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]
