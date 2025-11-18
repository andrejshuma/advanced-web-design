function getDoubleN(n) {
    let res
    return () => {
        if (res === undefined) {
            res = n;
        }
        res = res * 2
        return res;
    };
}