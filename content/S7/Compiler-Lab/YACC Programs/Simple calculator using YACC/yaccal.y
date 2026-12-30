
%{
#include<stdio.h>
#include<stdlib.h>
int yylex(void);
void yyerror(const char *s);
%}
%token NUM
%left '+' '-'
%left '*' '/' '%'
%left '(' ')'
%%
ArithmeticExpression: E{ printf("\nResult=%d\n",$$); return 0; }
;
E:E'+'E {$$=$1+$3;}
 |E'-'E {$$=$1-$3;}
 |E'*'E {$$=$1*$3;}
 |E'/'E {if($3==0){printf("\nDivision by zero\n"); exit(1);} $$=$1/$3;}
 |E'%'E {if($3==0){printf("\nDivision by zero\n"); exit(1);} $$=$1%$3;}
 |'('E')' {$$=$2;}
 | NUM {$$=$1;}
;
%%
void main()
{
   printf("\nEnter an arithmetic expression:\n");
   yyparse();
   }
void yyerror(const char *s)
{
   printf("\nInvalid expression\n");
}
