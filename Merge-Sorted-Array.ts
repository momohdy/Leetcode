function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let p1 = m - 1;
  let p2 = n - 1;
  let p3 = m + n - 1;

  while (p1 >= 0 && p2 >= 0) {
    if (nums1[p1] > nums2[p2]) {
      nums1[p3] = nums1[p1];
      p1--;
    } else {
      nums1[p3] = nums2[p2];
      p2--;
    }

    p3--;
  }

  while (p2 >= 0) {
    nums1[p3] = nums2[p2];
    p3--;
    p2--;
  }

  console.log(nums1);
}

// function main(): void {
//   //   const nums1 = [1, 2, 3, 0, 0, 0];
//   //   const nums2 = [2, 5, 6];
//   //   const m = 3;
//   //   const n = 3;

//   const nums1 = [0];
//   const nums2 = [1];
//   const m = 0;
//   const n = 1;

//   merge(nums1, m, nums2, n);
// }

// main();
