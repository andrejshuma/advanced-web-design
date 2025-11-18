function countBalancedNumbers(array) {
    return array.filter((number, index) =>
        array.slice(0, index).reduce((sum, num) => sum + num, 0) ===
        array.slice(index + 1).reduce((sum, num) => sum + num, 0)
    ).length;
}