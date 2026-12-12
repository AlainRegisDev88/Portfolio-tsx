from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import viewsets
from .models import Skills, Education, Profile, Projects, Experience, Journey
from .serializers import SkillsSerializer, EducationSerializer, profileSerializer, ProjectsSerializer,ExperienceSerializer, JourneySerializer
# Create your views here.

@api_view(['GET'])
def hello_world(request):
    return Response({"message": "Hello world"})
class ProfileViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = profileSerializer

class SkillsViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skills.objects.all()
    serializer_class = SkillsSerializer

class EducationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer
    
class ProjectsViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Projects.objects.all()
    serializer_class = ProjectsSerializer

class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer

class JourneyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Journey.objects.all()
    serializer_class = JourneySerializer
    
