var merge =function mergeArraysById(arr1, arr2) {
    const mergedMap = new Map();

    for (const obj of arr1) {
        mergedMap.set(obj.id, obj);
    }

    for (const obj2 of arr2) {
        const id = obj2.id;

        if (mergedMap.has(id)) {
            const obj1 = mergedMap.get(id);
            const mergedObject = { ...obj1, ...obj2 };
            mergedMap.set(id, mergedObject);

        } else {
            mergedMap.set(id, obj2);
        }
    }
    return Array.from(mergedMap.values()).sort((a,b) => a.id - b.id);
}