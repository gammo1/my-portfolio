
from django.contrib import admin
from .models import Project, Achievement, Resume, ContactMessage


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "is_published",
        "display_order",
        "created_at",
    )

    list_filter = ("category", "is_published")
    search_fields = ("title", "description")
    list_editable = ("is_published", "display_order")


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "date",
        "is_published",
        "display_order",
    )

    list_filter = ("is_published",)
    search_fields = ("title", "description")
    list_editable = ("is_published", "display_order")


@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "uploaded_at")
    list_filter = ("is_active",)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "is_read", "created_at")
    list_filter = ("is_read",)
    search_fields = ("name", "email", "subject")
    list_editable = ("is_read",)
