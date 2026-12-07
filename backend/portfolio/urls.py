from django.urls import path

from .views import (
    ProjectListView,
    AchievementListView,
    ResumeListView,
    ContactMessageCreateView,
)


urlpatterns = [
    path("projects/", ProjectListView.as_view(), name="project-list"),
    path("achievements/", AchievementListView.as_view(), name="achievement-list"),
    path("resume/", ResumeListView.as_view(), name="resume-list"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-create"),
]
