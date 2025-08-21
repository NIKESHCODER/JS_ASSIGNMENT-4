// Q1/ Find the product
let a = [1,2,3,4,5];
let product = 1;
for (let i = 0; i<a.length; i++){
    product = product * a[i]
}
console.log(product);

// Q2 find the sum
let b = [1,2,3,4,5];
let sum =0;
for (let i = 0; i<b.length;i++){
    sum = sum + b[i]
}
console.log(sum);

//Q3. count occurance

function count(n,k,A) {
let countk=0;
    for (i=0;i<n;i++){
        if (A[i]===k){
            countk++
        }
    }
   return countk; 
}
let n = 4, k = 3;
let A = [3, 3, 1, 2];
console.log(count(n, k, A));

//Q4. Even Odd
let findEvenOdd = (c) => {
    let sumeven=0;
    let sumodd =0;
    for (let i =0; i <c.length;i++){
        if(c[i]%2===0){
            sumeven=sumeven+c[i]
        } else {
            sumodd=sumodd+c[i]
        }
    }
    return[sumeven,sumodd]
}


let c = [ 1 ,2, 3, 4, 5, 6, 7]
console.log(findEvenOdd(c));

//Q5 Q5. Find whether the number is present or not
let N = 5;
let arr = [1,2,3,4,5,6];
let M = 2;
let found = false;
for (let i = 0; i < N; i++) {
    if (arr[i] === M) {
        found = true;
        break;
    }
}
console.log(found ? "YES" : "NO");
//Q6. Find higher age 
let j = 6;
let arr1 = [29,26,17,9,22,19];
for (let i =0; i<j;i++){
    if(arr1[i]>18){
        console.log("higher age is = ",arr1[i]);
        
    }
}
//Q7. increment of array
let h = 5;
let d = [];
let arr2 = [1,2,3,4,5];
for (let i =0; i<j; i++){
    if (arr2[i]>0){
        d=arr2[i]+1
        console.log(d);
        
    }
    
}

//Q8. pass or fail
let total_student=6;
let pass_marks = 32;
let obtaind_marks=[23,34,56,78,45,12];
found = true;
for (let i = 0; i <total_student;i++){
    if (obtaind_marks[i]<=pass_marks){
        found = false;
        
    }
}
console.log(found ? "pass":"fail");











