#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>

// unsigned long long holds factorials up to 20! (int overflows after 12!)
unsigned long long factorial(int n)
{
  if (n == 0)
    return 1;
  else
    return n * factorial(n - 1);
}

int main()
{
  char ip[] = "127.0.0.1";
  int port = 5566;
  int server_sock, client_sock;
  struct sockaddr_in server_addr, client_addr;
  socklen_t addr_size;
  int n;
  server_sock = socket(AF_INET, SOCK_STREAM, 0);
  if (server_sock < 0)
  {
    perror("[-] Socket Error");
    exit(1);
  }
  printf("[+]TCP server socket created.\n");

  server_addr.sin_family = AF_INET;
  server_addr.sin_port = htons(port);
  server_addr.sin_addr.s_addr = inet_addr(ip);

  n = bind(server_sock, (struct sockaddr *)&server_addr, sizeof(server_addr));
  if (n < 0)
  {
    perror("[-] Bind Error");
    exit(1);
  }
  printf("[+]Bind to the port number: %d\n", port);
  listen(server_sock, 5);
  printf("\nListening for Connections...");
  addr_size = sizeof(client_addr);

  client_sock = accept(server_sock, (struct sockaddr *)&client_addr, &addr_size);
  printf("\n[+]Client connected.");
  int num;

  recv(client_sock, &num, sizeof(num), 0);
  printf("Client: %d\n", num);

  // Factorial is not defined for negative numbers and 21! does not fit,
  // so the server sends 0 to tell the client the input is invalid
  unsigned long long result = (num < 0 || num > 20) ? 0 : factorial(num);

  send(client_sock, &result, sizeof(result), 0);

  close(client_sock);
  printf("[+]Client disconnected.\n\n");
  return 0;
}
