#include <stdio.h>

int burst[20], n, waiting[20], turnaround[20], priority[20], sorted[20], pid[20], time = 0;
void input() {
  printf("Enter No. of Processes: ");
  scanf("%d", & n);
  for (int i = 0; i < n; i++) {
    printf("Enter Burst time for P%d: ", i + 1);
    scanf("%d", & burst[i]);
    printf("Enter Priority for P%d: ", i + 1);
    scanf("%d", & priority[i]);
  }
}
void calculateWaiting() {
  for (int i = 0; i < n; i++) {
    waiting[i] = time;
    time += sorted[i];
  }
}
void calculateTurnAround() {
  for (int i = 0; i < n; i++) {
    turnaround[i] = waiting[i] + sorted[i];
  }
}
void printTable() {
  printf("\tProcess\t\tPriority\tBurst Time\tWaiting Time\tTurn Around Time\n");
  for (int i = 0; i < n; i++) {
    printf("\tP%d\t\t%d", pid[i], priority[i]);
    printf("\t\t%d\t\t%d\t\t%d \n", sorted[i], waiting[i], turnaround[i]);
  }
}
float calcAverage(int a[20]) {
  float sum = 0, avg;
  for (int i = 0; i < n; i++) {
    sum = sum + a[i];
  }
  avg = sum / n;
  return avg;
}
void copyArray() {
  for (int i = 0; i < n; i++) {
    sorted[i] = burst[i];
    pid[i] = i + 1;
  }
}
void sort() {
  int temp;
  for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
      if (priority[i] > priority[j]) {
      	temp = priority[j];
      	priority[j] = priority[i];
      	priority[i] = temp;
        temp = sorted[j];
        sorted[j] = sorted[i];
        sorted[i] = temp;
        temp = pid[j];
        pid[j] = pid[i];
        pid[i] = temp;
      }
    }
  }
}

void main() {
  input();
  copyArray();
  sort();
  calculateWaiting();
  calculateTurnAround();
  printTable();
  printf("\nAverage Waiting Time is: %f", calcAverage(waiting));
  printf("\nAverage Turn Around Time is: %f \n", calcAverage(turnaround));
}
