#include<stdio.h>
#include<sys/types.h>
#include<sys/socket.h>
#include<netinet/in.h>
#include<arpa/inet.h>
#include<stdlib.h>
#include<string.h>
#include<unistd.h>
#include<pthread.h>
#include<fcntl.h>

#define WSIZE 2
int sockfd, up = -1, low = 0, g;
// Both threads send frames on the same socket, so each frame (type byte
// and frame number) goes out in a single write() and can't be split up.
void sendframe(char type, int num) {
  char frame[1 + sizeof(int)];
  frame[0] = type;
  memcpy(frame + 1, & num, sizeof(num));
  write(sockfd, frame, sizeof(frame));
}
void * senddata() {
  char ch = 'd';
  while (1) {
    up++;
    while ((up - low) >= WSIZE) { // at most WSIZE frames unacknowledged
      printf("congestion.... \n");
      sleep(1);
    }
    printf("Data sent : %d\n", up);
    sendframe(ch, up);
    sleep(1);
  }
}
void * recvdata() {
  char c;
  char ch = 'd';
  while (1) {
    if (read(sockfd, & c, 1) <= 0 || read(sockfd, & g, sizeof(g)) <= 0)
      break; // server closed the connection
    if (c == 'a') {
      printf("Data acknowledged : %d\n", g);
      low++;
    } else if (c == 'c') {
      printf("Data %d corrupted, sending again\n", g);
      sendframe(ch, g);
    }
    sleep(1);
  }
  return 0;
}
int main() {
  pthread_t s, r;
  sockfd = socket(AF_INET, SOCK_STREAM, 0);
  struct sockaddr_in server;
  server.sin_family = AF_INET;
  server.sin_port = htons(8888);
  server.sin_addr.s_addr = INADDR_ANY;
  connect(sockfd, (struct sockaddr * ) & server, sizeof(server));
  pthread_create( & s, 0, senddata, 0);
  sleep(1);
  pthread_create( & r, 0, recvdata, 0);
  sleep(1);
  pthread_join(r, 0);
  return 0;
}


