import { Arr } from "./models";

// @CodeScene(disable:"Bumpy Road Ahead")
export function symmetricDifference(arr1: Arr, arr2: Arr) : Arr {
    const response = [];
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);

    for(const item of set1){
        if(!set2.has(item)) response.push(item);
    }

    for(const item of set2){
        if(!set1.has(item)) response.push(item);
    }

    return response;
}