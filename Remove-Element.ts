function removeElement(nums: number[], val: number): number {
    for(let i=0 ; i< nums.length;){
        if (nums[i]=== val) {
            nums.splice(i,1)
        } else {
            i++
        }
    }

    return nums.length;
};


function main(): void {
    const nums = [3, 2, 2, 3];
    const val = 3;

    const length = removeElement(nums, val);
    console.log({length});
    console.log({nums});
    
}

main()