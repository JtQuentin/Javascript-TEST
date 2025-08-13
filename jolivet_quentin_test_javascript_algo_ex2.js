/* 1­ (2pt) Create a JAVASCRIPT "F21" function which accepts 1 input parameter "A" of
table type with 9 positions as input.
2­ (7pt) Within the function, insert the necessary JAVASCRIPT code making it
possible to verify that all the positions are numbers (from 1 to 9) and all different
from each other.
3­ (1pt) The function must return true if the input array is good, false otherwise . */
F21 = A => {
    if (A.length !== 9) {
        return false;
    }

    for (let i = 0; i < A.length; i++){
        if (!Number.isInteger(A[i]) || A[i] < 1 || A[i] > 9){
            return false;
        }
    }

    if (new Set(A).size !== A.length){
        return false;
    }

    return true;
};