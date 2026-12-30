#include<stdio.h>
#include<string.h>
#include<sys/types.h>
#include<sys/socket.h>
#include<sys/time.h>
#include<netinet/in.h>
#include<arpa/inet.h>
#include<stdlib.h>
#include<unistd.h>

#define NFRAMES 5 // number of frames to send
#define TIMEOUT 3 // seconds to wait for an ACK

// Stop and wait sender: window size 1, so send one frame and wait for its ACK
int main() {
  int sockfd, frame = 0, g, n;
  char ch = 'd', c;
  struct sockaddr_in server;
  struct timeval tv;
  sockfd = socket(AF_INET, SOCK_STREAM, 0);
  memset(&server, 0, sizeof(server));
  server.sin_family = AF_INET;
  server.sin_port = htons(8888);
  server.sin_addr.s_addr = inet_addr("127.0.0.1");
  if (connect(sockfd, (struct sockaddr * ) & server, sizeof(server)) < 0) {
    perror("connect");
    exit(1);
  }
  // make read() give up after TIMEOUT seconds when no reply comes
  tv.tv_sec = TIMEOUT;
  tv.tv_usec = 0;
  setsockopt(sockfd, SOL_SOCKET, SO_RCVTIMEO, & tv, sizeof(tv));

  while (frame < NFRAMES) {
    printf("Data sent : %d\n", frame);
    write(sockfd, & ch, 1);
    write(sockfd, & frame, sizeof(frame));
    n = read(sockfd, & c, 1);
    if (n < 0) {
      printf("Timeout for data %d, sending again\n", frame);
      continue;
    }
    if (n == 0 || read(sockfd, & g, sizeof(g)) <= 0)
      break; // receiver closed the connection
    if (c == 'a' && g == frame) {
      printf("Ack received : %d\n", g);
      frame++; // move on to the next frame
    } else if (c == 'n') {
      printf("NAK received for data %d, sending again\n", g);
    }
    sleep(1);
  }
  printf("All frames sent\n");
  close(sockfd);
  return 0;
}
