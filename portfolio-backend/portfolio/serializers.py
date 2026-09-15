from rest_framework import serializers
from .models import Skills, Education, Profile, Projects, Experience, Journey


class SkillsSerializer(serializers.ModelSerializer): 
    class Meta:
        model = Skills
        fields = '__all__'


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = '__all__'
        

class profileSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Profile
        fields = '__all__'

        
class ProjectsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projects
        fields = '__all__'
        
class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = '__all__'
        
class JourneySerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Journey
        fields = '__all__'