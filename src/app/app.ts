import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {

  days: Date[] = [];
  selectedDay: Date | null = null;

  tasks: { [key: string]: string[] } = {};
  newTask: string = '';

  currentDate: Date = new Date(); // 👈 NEW (tracks month)

  today: string = new Date().toDateString();

  ngOnInit(): void {
    this.loadTasks();
    this.generateCalendar();
  }

  // 🔥 MONTH GENERATION (UPDATED)
  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    this.days = [];

    for (let i = 1; i <= daysInMonth; i++) {
      this.days.push(new Date(year, month, i));
    }
  }

  // 🔥 NAVIGATION
  prevMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  selectDay(day: Date): void {
    this.selectedDay = day;
  }

  addTask(): void {
    if (!this.selectedDay || !this.newTask.trim()) return;

    const key = this.selectedDay.toDateString();

    if (!this.tasks[key]) {
      this.tasks[key] = [];
    }

    this.tasks[key].push(this.newTask.trim());
    this.newTask = '';

    this.saveTasks();
  }

  getTasksForSelectedDay(): string[] {
    if (!this.selectedDay) return [];

    const key = this.selectedDay.toDateString();
    return this.tasks[key] || [];
  }

  deleteTask(index: number): void {
    if (!this.selectedDay) return;

    const key = this.selectedDay.toDateString();

    this.tasks[key].splice(index, 1);

    if (this.tasks[key].length === 0) {
      delete this.tasks[key];
    }

    this.saveTasks();
  }

  saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  loadTasks(): void {
    const saved = localStorage.getItem('tasks');
    this.tasks = saved ? JSON.parse(saved) : {};
  }
}