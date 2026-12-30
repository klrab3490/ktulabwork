-- sample EMP table used by the queries below (skip these lines if EMP already exists)
CREATE TABLE EMP(EMPNO INT PRIMARY KEY, EMPNAME VARCHAR(20), DESIGNATION VARCHAR(20), BASICSALARY INT);
INSERT INTO EMP VALUES(1, 'Arun', 'Engineer', 35000);
INSERT INTO EMP VALUES(2, 'Anjali', 'Manager', 50000);
INSERT INTO EMP VALUES(3, 'Bibin', 'Engineer', 30000);
INSERT INTO EMP VALUES(4, 'Divya', 'Clerk', 20000);
INSERT INTO EMP VALUES(5, 'Faisal', 'Executive', 40000);

select * from emp where empname like 'A%';

select * from emp where empname not like 'A%';

select * from emp where basicsalary between 30000 and 40000;

select sum(basicsalary), avg(basicsalary) from emp;

select count(*) from emp;

select max(basicsalary) as max_salary, min(basicsalary) as min_salary from emp;


SELECT MONTHS_BETWEEN (DATE '2010-08-01', DATE '2010-06-01') FROM DUAL;

SELECT LAST_DAY (DATE '2009-10-05') FROM DUAL;

SELECT COUNT(UNIQUE(DESIGNATION)) FROM EMP;
