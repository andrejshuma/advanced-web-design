function historize(obj) {
    let futureChanges = [];

    return {
        value: obj,
        change: function (n) {
            futureChanges.push(n);
        },
        apply: function (i) {
            if (i === undefined) i = futureChanges.length;

            for (let j = 0; j < i; j++) {
                Object.assign(obj, futureChanges[j])
            }
            futureChanges = futureChanges.slice(i);
        },

        rollback(x) {
            if (x === undefined) x = 1;
            futureChanges = futureChanges.slice(0, futureChanges.length - x);
        },

        get(i) {
            return futureChanges[i-1];
        }
    };
}
