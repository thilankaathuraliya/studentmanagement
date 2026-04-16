import { Component } from '@angular/core';
import { StudentServiceService } from '../../services/student-service.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list-component',
  templateUrl: './student-list-component.component.html',
  styleUrls: ['./student-list-component.component.css']
})
export class StudentListComponentComponent {

  constructor(private studentService:StudentServiceService){}
  students:Student[] = [];
  ngOnInit(){
    debugger;
    this.studentService.getStudents().subscribe((data)=>{
      this.students = data;
    })
  }
}
