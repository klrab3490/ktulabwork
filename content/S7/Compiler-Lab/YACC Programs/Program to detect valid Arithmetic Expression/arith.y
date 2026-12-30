%{
#include <stdio.h>
#include <stdlib.h>
int yylex(void);
int yyerror(const char *s);
%}
%token NUMBER ID
%left '+''-'
%left '*''/'
%%
exp : exp'+'exp| exp'-'exp
| exp'*'exp
| exp'/'exp
| '('exp')'
| NUMBER
| ID ;
%%
int main()
{
printf("Enter the expression: ");
yyparse();
printf("valid expression: \n");
}
int yyerror(const char *s)
{
printf("invalid expression:\n");
exit(1);
}
