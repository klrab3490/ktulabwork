#include<stdio.h>
#include<string.h>
#include<sys/types.h>
#include<sys/socket.h>
#include<netinet/in.h>
#include<arpa/inet.h>
#include<stdlib.h>
#include<unistd.h>

// Stop and wait receiver: accepts one frame at a time and replies with ACK or NAK
int main() {
  int g, k;
  char ch, ca = 'a', cn = 'n';
  struct sockaddr_in server, client;
  socklen_t len = sizeof(client);
  memset(&server, 0, sizeof(server));
  server.sin_family = AF_INET;
  server.sin_port = htons(8888);
  server.sin_addr.s_addr = INADDR_ANY;

  int sockfd = socket(AF_INET, SOCK_STREAM, 0);
  bind(sockfd, (struct sockaddr * ) & server, sizeof(server));
  listen(sockfd, 5);
  printf("Server is waiting...... \n");
  int newfd = accept(sockfd, (struct sockaddr * ) & client, & len);

  while (1) {
    if (read(newfd, & ch, 1) <= 0 || read(newfd, & g, sizeof(g)) <= 0)
      break; // sender closed the connection
    k = rand() % 5;
    if (k == 0) {
      // frame arrived damaged: ask the sender to resend it
      printf("Data %d corrupted, sending NAK\n", g);
      write(newfd, & cn, 1);
      write(newfd, & g, sizeof(g));
    } else if (k == 1) {
      // frame lost: send nothing, the sender will time out
      printf("Data %d lost, no ACK sent\n", g);
    } else {
      printf("Data received : %d\n", g);
      write(newfd, & ca, 1);
      write(newfd, & g, sizeof(g));
      printf("Data acknowledged : %d\n", g);
    }
  }
  printf("Sender disconnected\n");
  close(newfd);
  close(sockfd);
  return 0;
}
