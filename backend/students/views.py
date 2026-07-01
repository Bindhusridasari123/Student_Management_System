from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Avg
from .models import Student
from .serializers import StudentSerializer


# -------------------------
# CREATE STUDENT
# -------------------------
@api_view(['POST'])
def create_student(request):
    serializer = StudentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


# -------------------------
# LIST ALL STUDENTS
# -------------------------
@api_view(['GET'])
def get_students(request):
    students = Student.objects.all()
    serializer = StudentSerializer(students, many=True)
    return Response(serializer.data)


# -------------------------
# GET SINGLE STUDENT (PROFILE PAGE)
# -------------------------
@api_view(['GET'])
def get_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
        serializer = StudentSerializer(student)
        return Response(serializer.data)
    
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=404)


# -------------------------
# UPDATE STUDENT
# -------------------------
@api_view(['PUT'])
def update_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=404)

    serializer = StudentSerializer(instance=student, data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=400)


# -------------------------
# DELETE STUDENT
# -------------------------
@api_view(['DELETE'])
def delete_student(request, pk):
    try:
        student = Student.objects.get(id=pk)
        student.delete()
        return Response({"message": "Deleted successfully"})
    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=404)


# -------------------------
# DASHBOARD STATS (UPGRADED)
# -------------------------
@api_view(['GET'])
def dashboard_stats(request):
    students = Student.objects.all()

    total_students = students.count()

    avg_marks = students.aggregate(Avg('marks'))['marks__avg'] or 0
    avg_attendance = students.aggregate(Avg('attendance'))['attendance__avg'] or 0

    high_performers = students.filter(marks__gte=75).count()

    topper = students.order_by('-marks').first()

    return Response({
        "total_students": total_students,
        "average_marks": round(avg_marks, 2),
        "average_attendance": round(avg_attendance, 2),
        "high_performers": high_performers,
        "topper": {
            "name": topper.name if topper else None,
            "marks": topper.marks if topper else None
        }
    })


# -------------------------
# MARKS CHART DATA (UPGRADED)
# -------------------------
@api_view(['GET'])
def student_marks_chart(request):
    students = Student.objects.all()

    data = [
        {
            "name": student.name,
            "marks": student.marks
        }
        for student in students
    ]

    return Response(data)