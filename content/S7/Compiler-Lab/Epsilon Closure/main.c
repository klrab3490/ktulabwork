#include<stdio.h>
#include<string.h>
char result[20][20],copy[20],states[20][20];
void add_state(char a[20],int i){
strcpy(result[i],a);
}
void display(int n){
int k=0;
printf("Epsilon closure of %s = { ",copy);
while(k < n){
printf(" %s",result[k]);
k++;
}
printf(" }\n");
}
int main(){
FILE *INPUT;
INPUT=fopen("input.txt","r");
char state[20];
int end,i=0,n,k=0,p,j,found;
char state1[20],input[20],state2[20];
printf("Enter the no of states: ");
scanf("%d",&n);
printf("Enter the states");
for(k=0;k<n;k++){
scanf("%s",states[k]);
}
for( k=0;k<n;k++)
{
i=0;
strcpy(state,states[k]);
strcpy(copy,state);

add_state(state,i++);
for(p=0;p<i;p++)
{
strcpy(state,result[p]);
rewind(INPUT);
while(1)
{
end = fscanf(INPUT,"%s%s%s",state1,input,state2);
if (end == EOF )
{

break;

}
if( strcmp(state,state1) == 0 ){
if( strcmp(input,"e") == 0 ) {
found=0;
for(j=0;j<i;j++)
if( strcmp(result[j],state2) == 0 )
found=1;
if(!found)
add_state(state2,i++);
}
}
}
}
display(i);
}
return 0;
}
