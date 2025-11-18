function sum_peaks(x){
    return x.reduce((sum,val,i) => {
        const left = x[i - 1];
        const right = x[i + 1];

        const isLeftOk = (left === undefined) || (val > left);
        const isRightOk = (right === undefined) || (val > right);

        return isLeftOk && isRightOk ? sum+val : sum;
    },0)
}