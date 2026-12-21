window.LESSON_CONTENT = Object.assign(window.LESSON_CONTENT, {
  125: {
    statement: 'Ignore characters that are not letters or digits, compare the remaining characters without regard to case, and decide whether the sequence reads the same in both directions.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', why: 'After filtering and lowercasing, both directions match.' },
      { input: 's = "race a car"', output: 'false', why: 'The filtered sequence differs when read backward.' },
      { input: 's = " "', output: 'true', why: 'Filtering leaves an empty sequence, which is symmetric.' }
    ],
    constraints: ['1 ≤ s.length ≤ 2 × 10⁵', 's contains printable ASCII characters.'],
    observation: 'Only the outside pair of relevant characters needs to be compared at each step.',
    brute: 'Build a normalized string containing only lowercase letters and digits, then compare it with its reverse.',
    bruteTime: 'O(n)', bruteSpace: 'O(n)',
    optimized: 'Move one pointer inward from each end, skipping non-alphanumeric characters. Compare lowercase forms and stop on a mismatch.',
    why: 'Each matching outer pair is necessary for a palindrome; advancing both pointers checks each relevant pair exactly once.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Skip punctuation and spaces on both sides.', 'Compare letters case-insensitively.', 'An empty normalized string is valid.'],
    visualizer: { title: 'Compare inward from both ends', description: 'Skip punctuation, then compare normalized characters at the two pointers.', topLabel: 'TWO-POINTER SCAN', dataTitle: 'POINTER STATE', inputHelp: 'Provide a printable ASCII string (up to 500 characters for the trace).', defaultInput: { s: 'A man, a plan, a canal: Panama' } },
    code: {
      java: `class Solution {
    public boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            }
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            }
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
      python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True`,
      typescript: `function isPalindrome(s: string): boolean {
    let left = 0;
    let right = s.length - 1;
    const isAlphaNumeric = (char: string) => /[a-z0-9]/i.test(char);
    while (left < right) {
        while (left < right && !isAlphaNumeric(s[left])) left++;
        while (left < right && !isAlphaNumeric(s[right])) right--;
        if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
        left++;
        right--;
    }
    return true;
}`
    }
  },
  283: {
    statement: 'Move every zero to the end of nums while keeping all non-zero values in their original relative order. Modify the input array itself.',
    examples: [
      { input: 'nums = [0,1,0,3,12]', output: '[1,3,12,0,0]', why: 'The non-zero values remain in order, followed by two zeroes.' },
      { input: 'nums = [0]', output: '[0]', why: 'An array with one zero is already in the required form.' }
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁴', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1', 'Perform the change in place.'],
    observation: 'A write pointer marks the next position for a non-zero value; the scan pointer finds those values.',
    brute: 'Copy non-zero values into a second array, append the required zeroes, then copy back.',
    bruteTime: 'O(n)', bruteSpace: 'O(n)',
    optimized: 'Scan left to right. When a non-zero value appears, swap it into the next write position and advance the write pointer.',
    why: 'The scan visits non-zero values in input order, and writing them in that order preserves their relative order.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Do not increment the write pointer for zeroes.', 'Preserve the order of non-zero values.', 'Swap in place instead of allocating a copy.'],
    visualizer: { title: 'Compact non-zero values', description: 'Scan each value and write non-zero values at the next open position.', topLabel: 'READ / WRITE POINTERS', dataTitle: 'POINTER STATE', inputHelp: 'Provide nums as an integer array (1–200 values for the trace).', defaultInput: { nums: [0, 1, 0, 3, 12] } },
    code: {
      java: `class Solution {
    public void moveZeroes(int[] nums) {
        int write = 0;
        for (int scan = 0; scan < nums.length; scan++) {
            if (nums[scan] != 0) {
                int value = nums[scan];
                nums[scan] = nums[write];
                nums[write] = value;
                write++;
            }
        }
    }
}`,
      python: `class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        write = 0
        for scan in range(len(nums)):
            if nums[scan] != 0:
                nums[write], nums[scan] = nums[scan], nums[write]
                write += 1`,
      typescript: `function moveZeroes(nums: number[]): void {
    let write = 0;
    for (let scan = 0; scan < nums.length; scan++) {
        if (nums[scan] !== 0) {
            [nums[write], nums[scan]] = [nums[scan], nums[write]];
            write++;
        }
    }
}`
    }
  },
  167: {
    statement: 'In a sorted array, find the unique pair that sums to target and return its positions using one-based indexing.',
    examples: [
      { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]', why: 'The first two values sum to 9.' },
      { input: 'numbers = [2,3,4], target = 6', output: '[1,3]', why: 'The values at one-based positions 1 and 3 sum to 6.' },
      { input: 'numbers = [-1,0], target = -1', output: '[1,2]', why: 'The only pair sums to −1.' }
    ],
    constraints: ['2 ≤ numbers.length ≤ 3 × 10⁴', '−1000 ≤ numbers[i], target ≤ 1000', 'numbers is sorted non-decreasingly.', 'Exactly one answer exists; use constant extra space.'],
    observation: 'Because the array is sorted, moving the left pointer up increases the sum, while moving the right pointer down decreases it.',
    brute: 'Try all pairs of positions and compare their sum to target.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Start at both ends. Move the left pointer right when the sum is too small and the right pointer left when it is too large.',
    why: 'Sorted order lets each comparison eliminate an entire range of impossible partners.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Return one-based positions, not zero-based indices.', 'Do not use a hash map; the sorted property enables constant space.', 'Move only one pointer on each non-matching comparison.'],
    visualizer: { title: 'Search the sorted pair', description: 'Adjust the left or right pointer based on the current sum.', topLabel: 'SORTED TWO-POINTER SEARCH', dataTitle: 'POINTERS / SUM', inputHelp: 'Provide sorted numbers and integer target (2–200 values for the trace).', defaultInput: { numbers: [2, 7, 11, 15], target: 9 } },
    code: {
      java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0;
        int right = numbers.length - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) {
                return new int[] { left + 1, right + 1 };
            }
            if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
        throw new IllegalStateException("No solution exists");
    }
}`,
      python: `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            total = numbers[left] + numbers[right]
            if total == target:
                return [left + 1, right + 1]
            if total < target:
                left += 1
            else:
                right -= 1
        raise ValueError("No solution exists")`,
      typescript: `function twoSum(numbers: number[], target: number): number[] {
    let left = 0;
    let right = numbers.length - 1;
    while (left < right) {
        const sum = numbers[left] + numbers[right];
        if (sum === target) return [left + 1, right + 1];
        if (sum < target) left++;
        else right--;
    }
    throw new Error("No solution exists");
}`
    }
  },
  15: {
    statement: 'Return every distinct triple of values in nums whose sum is zero. A value may be used only as many times as it occurs in the input.',
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', why: 'These are the only distinct value triples that sum to zero.' },
      { input: 'nums = [0,1,1]', output: '[]', why: 'No three values sum to zero.' },
      { input: 'nums = [0,0,0]', output: '[[0,0,0]]', why: 'The three zeroes form one distinct triplet.' }
    ],
    constraints: ['3 ≤ nums.length ≤ 3000', '−10⁵ ≤ nums[i] ≤ 10⁵', 'The result must not contain duplicate triplets.'],
    observation: 'After sorting, fix one value and use two pointers to find pairs that complete the sum to zero.',
    brute: 'Enumerate all triples, check their sum, then deduplicate the matching triples.',
    bruteTime: 'O(n³)', bruteSpace: 'O(number of results)',
    optimized: 'Sort nums. For each distinct fixed value, move two pointers according to the sum and skip duplicate values after recording a match.',
    why: 'Sorting makes pair sums monotonic and adjacent equal values easy to skip, so each unique triplet is produced once.',
    time: 'O(n²)', space: 'O(n) worst case for the language sort implementation, excluding output', mistakes: ['Skip repeated fixed values.', 'After a match, advance both pointers and skip their duplicate values.', 'The output triplets are values, not indices.'],
    visualizer: { title: 'Find unique zero-sum triples', description: 'Fix one value and move two pointers across the sorted remainder.', topLabel: 'SORT / FIX / SCAN', dataTitle: 'FIXED VALUE / TRIPLETS', inputHelp: 'Provide 3–60 integers in nums for a responsive trace.', defaultInput: { nums: [-1, 0, 1, 2, -1, -4] } },
    code: {
      java: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> answer = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    answer.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) left++;
                    while (left < right && nums[right] == nums[right + 1]) right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        return answer;
    }
}`,
      python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        answer = []
        for i in range(len(nums) - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total == 0:
                    answer.append([nums[i], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1
                elif total < 0:
                    left += 1
                else:
                    right -= 1
        return answer`,
      typescript: `function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b);
    const answer: number[][] = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1;
        let right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum === 0) {
                answer.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return answer;
}`
    }
  },
  16: {
    statement: 'Choose three values at distinct indices whose sum is closest to target, and return that sum. The input guarantees a unique closest sum.',
    examples: [
      { input: 'nums = [-1,2,1,-4], target = 1', output: '2', why: 'The sum −1 + 2 + 1 is 2, the closest possible sum.' },
      { input: 'nums = [0,0,0], target = 1', output: '0', why: 'The only triple sums to zero.' }
    ],
    constraints: ['3 ≤ nums.length ≤ 500', '−1000 ≤ nums[i] ≤ 1000', '−10⁴ ≤ target ≤ 10⁴', 'Exactly one closest sum exists.'],
    observation: 'For a fixed value in sorted order, two pointers move the sum toward target without testing every pair.',
    brute: 'Evaluate the sum of every triple and keep the one with the smallest absolute difference from target.',
    bruteTime: 'O(n³)', bruteSpace: 'O(1)',
    optimized: 'Sort nums, fix each first value, and sweep the remaining range with two pointers. Keep the closest sum and move the pointer that can bring the sum toward target.',
    why: 'For a fixed first value, sorted order makes increasing the left value raise the sum and decreasing the right value lower it.',
    time: 'O(n²)', space: 'O(n) worst case for the language sort implementation', mistakes: ['Compare absolute differences, not signed differences.', 'Return the closest sum rather than the three values.', 'Stop immediately if the sum equals target.'],
    visualizer: { title: 'Approach the target sum', description: 'Fix one value and adjust the two pointers while tracking the closest sum.', topLabel: 'CLOSEST-SUM SEARCH', dataTitle: 'CURRENT BEST', inputHelp: 'Provide 3–60 integers in nums and an integer target for the trace.', defaultInput: { nums: [-1, 2, 1, -4], target: 1 } },
    code: {
      java: `import java.util.Arrays;

class Solution {
    public int threeSumClosest(int[] nums, int target) {
        Arrays.sort(nums);
        int closest = nums[0] + nums[1] + nums[2];
        for (int i = 0; i < nums.length - 2; i++) {
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (Math.abs(sum - target) < Math.abs(closest - target)) {
                    closest = sum;
                }
                if (sum == target) return sum;
                if (sum < target) left++;
                else right--;
            }
        }
        return closest;
    }
}`,
      python: `class Solution:
    def threeSumClosest(self, nums: list[int], target: int) -> int:
        nums.sort()
        closest = nums[0] + nums[1] + nums[2]
        for i in range(len(nums) - 2):
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if abs(total - target) < abs(closest - target):
                    closest = total
                if total == target:
                    return total
                if total < target:
                    left += 1
                else:
                    right -= 1
        return closest`,
      typescript: `function threeSumClosest(nums: number[], target: number): number {
    nums.sort((a, b) => a - b);
    let closest = nums[0] + nums[1] + nums[2];
    for (let i = 0; i < nums.length - 2; i++) {
        let left = i + 1;
        let right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (Math.abs(sum - target) < Math.abs(closest - target)) closest = sum;
            if (sum === target) return sum;
            if (sum < target) left++;
            else right--;
        }
    }
    return closest;
}`
    }
  },
  11: {
    statement: 'Choose two vertical lines that form a container with the x-axis and return the largest area it can hold.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', why: 'The lines at zero-based indices 1 and 8 give width 7 and limiting height 7.' },
      { input: 'height = [1,1]', output: '1', why: 'The only pair has width 1 and height 1.' }
    ],
    constraints: ['2 ≤ height.length ≤ 10⁵', '0 ≤ height[i] ≤ 10⁴'],
    observation: 'The area is limited by the shorter boundary; moving the taller boundary inward cannot improve that limiting height.',
    brute: 'Compute the area for every pair of lines and keep the maximum.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Start with the widest pair. At each step, record width × shorter height, then move the pointer at the shorter line inward.',
    why: 'After discarding the shorter side, every narrower pair using that same boundary has no greater height and less width.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Use the shorter of the two heights.', 'Width is the difference between indices.', 'Move the shorter boundary, not the taller one.'],
    visualizer: { title: 'Maximize container area', description: 'Measure the current container, then move its shorter boundary inward.', topLabel: 'CONTAINER POINTERS', dataTitle: 'AREA CHECKS', inputHelp: 'Provide 2–200 non-negative heights.', defaultInput: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] } },
    code: {
      java: `class Solution {
    public int maxArea(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int best = 0;
        while (left < right) {
            int area = (right - left) * Math.min(height[left], height[right]);
            best = Math.max(best, area);
            if (height[left] <= height[right]) left++;
            else right--;
        }
        return best;
    }
}`,
      python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        best = 0
        while left < right:
            area = (right - left) * min(height[left], height[right])
            best = max(best, area)
            if height[left] <= height[right]:
                left += 1
            else:
                right -= 1
        return best`,
      typescript: `function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let best = 0;
    while (left < right) {
        const area = (right - left) * Math.min(height[left], height[right]);
        best = Math.max(best, area);
        if (height[left] <= height[right]) left++;
        else right--;
    }
    return best;
}`
    }
  },
  75: {
    statement: 'Sort an array containing only 0, 1, and 2 in ascending order, in place, without calling a sorting library.',
    examples: [
      { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]', why: 'All 0s come first, then 1s, then 2s.' },
      { input: 'nums = [2,0,1]', output: '[0,1,2]', why: 'The three color values are placed in ascending order.' }
    ],
    constraints: ['1 ≤ nums.length ≤ 300', 'Each nums[i] is 0, 1, or 2.', 'Do not use a library sort.'],
    observation: 'Three boundaries divide the array into sorted 0s, unclassified values, and sorted 2s.',
    brute: 'Sort the values with a comparison-based sorting algorithm.',
    bruteTime: 'O(n log n)', bruteSpace: 'O(1) to O(n), depending on the sort',
    optimized: 'Use low, mid, and high pointers. Move 0s to the front, leave 1s in the middle, and move 2s to the back in one pass.',
    why: 'The mid pointer processes each unclassified value; swaps with high are rechecked because the incoming value is not yet classified.',
    time: 'O(n)', space: 'O(1)', mistakes: ['After swapping a 2 with high, do not advance mid.', 'Advance both low and mid after placing a 0.', 'Do not call the library sort.'],
    visualizer: { title: 'Partition the three colors', description: 'Classify values with low, mid, and high pointers in one pass.', topLabel: 'DUTCH-NATIONAL-FLAG PARTITION', dataTitle: 'PARTITION BOUNDARIES', inputHelp: 'Provide 1–200 values in nums; every value must be 0, 1, or 2.', defaultInput: { nums: [2, 0, 2, 1, 1, 0] } },
    code: {
      java: `class Solution {
    public void sortColors(int[] nums) {
        int low = 0;
        int mid = 0;
        int high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums, low, mid);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums, mid, high);
                high--;
            }
        }
    }

    private void swap(int[] nums, int i, int j) {
        int value = nums[i];
        nums[i] = nums[j];
        nums[j] = value;
    }
}`,
      python: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        low = mid = 0
        high = len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1`,
      typescript: `function sortColors(nums: number[]): void {
    let low = 0;
    let mid = 0;
    let high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}`
    }
  },
  42: {
    statement: 'Given bar heights for a width-1 elevation map, compute the total number of water units that remain trapped between the bars.',
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', why: 'The gaps between the surrounding taller bars hold six units in total.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9', why: 'The bounded dips together hold nine units.' }
    ],
    constraints: ['1 ≤ height.length ≤ 2 × 10⁴', '0 ≤ height[i] ≤ 10⁵'],
    observation: 'At a position, trapped water depends on the shorter of the tallest bars on its left and right.',
    brute: 'For each position, scan left and right to find both maxima, then add the bounded water at that position.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Keep left and right pointers and their maximum heights. Process the side with the smaller current boundary, adding its known water amount.',
    why: 'The smaller boundary proves the processed side’s water level; a taller unseen boundary on the other side cannot lower it.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Water is bounded by the shorter side maximum.', 'Never add a negative water amount.', 'Advance the side whose current height is no greater than the other side.'],
    visualizer: { title: 'Measure trapped water', description: 'Track both boundary maxima and process the side with the lower current bar.', topLabel: 'ELEVATION POINTERS', dataTitle: 'BOUNDARY MAXIMA / WATER', inputHelp: 'Provide 1–200 non-negative bar heights.', defaultInput: { height: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] } },
    code: {
      java: `class Solution {
    public int trap(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int leftMax = 0;
        int rightMax = 0;
        int water = 0;
        while (left < right) {
            if (height[left] <= height[right]) {
                leftMax = Math.max(leftMax, height[left]);
                water += leftMax - height[left];
                left++;
            } else {
                rightMax = Math.max(rightMax, height[right]);
                water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
}`,
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        left_max = right_max = water = 0
        while left < right:
            if height[left] <= height[right]:
                left_max = max(left_max, height[left])
                water += left_max - height[left]
                left += 1
            else:
                right_max = max(right_max, height[right])
                water += right_max - height[right]
                right -= 1
        return water`,
      typescript: `function trap(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let water = 0;
    while (left < right) {
        if (height[left] <= height[right]) {
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
            left++;
        } else {
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}`
    }
  }
});
