let arr = [1, 2, 2, 3, 3, 3, 4, 2];
let max = 0;
let so = arr[0];

for (let i = 0; i < arr.length; i++) {
    let dem = 0;
    for (let j = 0; j < arr.length; j++) {
        if (arr[i] === arr[j]) dem++;
    }
    if (dem > max) {
        max = dem;
        so = arr[i];
    }
}

console.log(so, "xuất hiện", max)
