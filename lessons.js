window.LESSON_CONTENT = {
  1: {
    statement: 'Find two different positions in nums whose values add up to target, then return those positions. The input guarantees exactly one valid pair; either index order is acceptable.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', why: 'Values 2 and 7 add to 9.' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', why: 'Values 2 and 4 add to 6.' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]', why: 'The equal values are at two distinct positions.' }
    ],
    constraints: ['2 ≤ nums.length ≤ 10⁴', '−10⁹ ≤ nums[i] ≤ 10⁹', '−10⁹ ≤ target ≤ 10⁹', 'Exactly one answer exists.'],
    observation: 'At each value x, its partner must be target − x. A map of earlier values makes that lookup constant time.',
    brute: 'Try every pair of indices and test whether the values add to target.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Scan once. Look up target − nums[i] before storing nums[i]; return both indices as soon as the complement is found.',
    why: 'The map contains only earlier indices, so the current element cannot be reused. The unique-answer guarantee ensures a match is found.',
    time: 'O(n) average', space: 'O(n)', mistakes: ['Check for the complement before inserting the current value.', 'Store indices as well as values.', 'Do not assume the input is sorted.'],
    visualizer: { title: 'Watch the hash map work', description: 'Check the complement before storing each value.', topLabel: 'ARRAY SCAN', dataTitle: 'SEEN VALUES', inputHelp: 'Provide nums (2–200 integers) and integer target.', defaultInput: { nums: [2, 7, 11, 15], target: 9 } },
    code: {
      java: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }
        throw new IllegalStateException("No solution exists");
    }
}`,
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen: dict[int, int] = {}
        for index, value in enumerate(nums):
            complement = target - value
            if complement in seen:
                return [seen[complement], index]
            seen[value] = index
        raise ValueError("No solution exists")`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        const match = seen.get(complement);
        if (match !== undefined) {
            return [match, i];
        }
        seen.set(nums[i], i);
    }
    throw new Error("No solution exists");
}`
    }
  },
  217: {
    statement: 'Determine whether nums contains any value more than once. Return true as soon as a repeated value is found; otherwise return false.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true', why: 'The value 1 appears at indices 0 and 3.' },
      { input: 'nums = [1,2,3,4]', output: 'false', why: 'Every value is distinct.' },
      { input: 'nums = [1,1,1,3,3,4,3,2,4,2]', output: 'true', why: 'The scan encounters repeated values.' }
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i] ≤ 10⁹'],
    observation: 'A set records values already visited; the first failed insertion proves a duplicate exists.',
    brute: 'Compare every pair of positions. This checks all possible duplicates but takes quadratic time.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Insert each value into a hash set. If it is already present, return true; finishing the scan means all values are unique.',
    why: 'The set contains exactly the values from earlier positions, so membership detects a repeated value immediately.',
    time: 'O(n) average', space: 'O(n)', mistakes: ['Do not sort the input if its original order should remain untouched.', 'Return false only after the entire array has been scanned.'],
    visualizer: { title: 'Detect a repeated value', description: 'Track values in a set and stop at the first repeat.', topLabel: 'ARRAY SCAN', dataTitle: 'SEEN SET', inputHelp: 'Provide nums as an integer array (1–200 values for the trace).', defaultInput: { nums: [1, 2, 3, 1] } },
    code: {
      java: `import java.util.HashSet;
import java.util.Set;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int value : nums) {
            if (!seen.add(value)) {
                return true;
            }
        }
        return false;
    }
}`,
      python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        seen: set[int] = set()
        for value in nums:
            if value in seen:
                return True
            seen.add(value)
        return False`,
      typescript: `function containsDuplicate(nums: number[]): boolean {
    const seen = new Set<number>();
    for (const value of nums) {
        if (seen.has(value)) {
            return true;
        }
        seen.add(value);
    }
    return false;
}`
    }
  },
  242: {
    statement: 'Check whether s and t contain the same letters with the same multiplicities. Their character order does not matter.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true', why: 'Both strings contain the same letter counts.' },
      { input: 's = "rat", t = "car"', output: 'false', why: 'The letter counts differ.' }
    ],
    constraints: ['1 ≤ s.length, t.length ≤ 5 × 10⁴', 'Both strings contain lowercase English letters.'],
    observation: 'Anagrams have equal length and identical frequency for each of the 26 lowercase letters.',
    brute: 'Sort both strings and compare the resulting character sequences.',
    bruteTime: 'O(n log n)', bruteSpace: 'O(n)',
    optimized: 'Reject different lengths. Count each character from s and subtract the matching character from t; all counts must finish at zero.',
    why: 'Each matching character contributes +1 and −1 to the same bucket, so equal multisets cancel completely.',
    time: 'O(n)', space: 'O(1)', mistakes: ['Check lengths before counting.', 'Account for repeated characters, not just distinct letters.', 'The fixed 26-slot count relies on the lowercase-English constraint.'],
    visualizer: { title: 'Compare character counts', description: 'Build frequency counts and subtract characters from the second string.', topLabel: 'CHARACTER SCAN', dataTitle: 'LETTER COUNTS', inputHelp: 'Provide two lowercase strings s and t (up to 500 characters each for the trace).', defaultInput: { s: 'anagram', t: 'nagaram' } },
    code: {
      java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }
        int[] counts = new int[26];
        for (int i = 0; i < s.length(); i++) {
            counts[s.charAt(i) - 'a']++;
            counts[t.charAt(i) - 'a']--;
        }
        for (int count : counts) {
            if (count != 0) {
                return false;
            }
        }
        return true;
    }
}`,
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        counts = [0] * 26
        for left, right in zip(s, t):
            counts[ord(left) - ord('a')] += 1
            counts[ord(right) - ord('a')] -= 1
        return all(count == 0 for count in counts)`,
      typescript: `function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false;
    }
    const counts = Array<number>(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        counts[s.charCodeAt(i) - 97]++;
        counts[t.charCodeAt(i) - 97]--;
    }
    return counts.every(count => count === 0);
}`
    }
  },
  49: {
    statement: 'Group together strings that have the same letters with the same counts. The order of groups and the strings inside each group does not matter.',
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]', why: 'Strings share a group exactly when their character counts match.' },
      { input: 'strs = [""]', output: '[[""]]', why: 'The empty string forms a group of its own.' },
      { input: 'strs = ["a"]', output: '[["a"]]', why: 'A single string produces one group.' }
    ],
    constraints: ['1 ≤ strs.length ≤ 10⁴', '0 ≤ strs[i].length ≤ 100', 'Each string contains lowercase English letters.'],
    observation: 'A canonical 26-letter frequency signature is identical for every anagram and can serve as a hash-map key.',
    brute: 'Compare each word against words already placed in candidate groups, checking letter counts each time.',
    bruteTime: 'O(n² · k)', bruteSpace: 'O(n · k)',
    optimized: 'Count the 26 letters in each string, use that count vector as a map key, and append the string to the matching bucket.',
    why: 'Two strings have the same count vector exactly when one can be rearranged to form the other.',
    time: 'O(n · k)', space: 'O(n · k)', mistakes: ['Use all letter counts in the key so different words cannot collide.', 'Keep the empty string as a valid key.', 'Output order is unrestricted.'],
    visualizer: { title: 'Build anagram groups', description: 'Compute a letter-count signature and append each word to its matching bucket.', topLabel: 'WORD SCAN', dataTitle: 'SIGNATURE GROUPS', inputHelp: 'Provide 1–200 lowercase strings in strs.', defaultInput: { strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] } },
    code: {
      java: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : strs) {
            int[] counts = new int[26];
            for (char letter : word.toCharArray()) {
                counts[letter - 'a']++;
            }
            StringBuilder key = new StringBuilder();
            for (int count : counts) {
                key.append('#').append(count);
            }
            groups.computeIfAbsent(key.toString(), ignored -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}`,
      python: `from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
        for word in strs:
            counts = [0] * 26
            for letter in word:
                counts[ord(letter) - ord('a')] += 1
            groups[tuple(counts)].append(word)
        return list(groups.values())`,
      typescript: `function groupAnagrams(strs: string[]): string[][] {
    const groups = new Map<string, string[]>();
    for (const word of strs) {
        const counts = Array<number>(26).fill(0);
        for (const letter of word) {
            counts[letter.charCodeAt(0) - 97]++;
        }
        const key = counts.join(',');
        const group = groups.get(key) ?? [];
        group.push(word);
        groups.set(key, group);
    }
    return Array.from(groups.values());
}`
    }
  },
  347: {
    statement: 'Return the k values that occur most often in nums. The result can be in any order, and the input guarantees a unique set of k most-frequent values.',
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]', why: '1 occurs three times and 2 occurs twice.' },
      { input: 'nums = [1], k = 1', output: '[1]', why: 'The sole value is the most frequent.' }
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴', '1 ≤ k ≤ number of distinct values', 'The answer is unique.'],
    observation: 'Frequency is at most n, so values can be grouped into buckets indexed by count instead of sorted by frequency.',
    brute: 'Count frequencies, sort distinct values by their counts, then take the first k.',
    bruteTime: 'O(n log n)', bruteSpace: 'O(n)',
    optimized: 'Count each value, place values into frequency buckets, and scan buckets from largest count down until k values are collected.',
    why: 'A value in a higher-frequency bucket always ranks ahead of one in a lower bucket, so descending bucket traversal returns the top k.',
    time: 'O(n)', space: 'O(n)', mistakes: ['Return values, not the frequency counts.', 'Stop only after k distinct values have been collected.', 'The unique-answer guarantee avoids a tie at the cutoff.'],
    visualizer: { title: 'Select the most frequent values', description: 'Count values, place them into frequency buckets, then collect from the largest bucket.', topLabel: 'FREQUENCY BUCKETS', dataTitle: 'COUNTS / BUCKETS', inputHelp: 'Provide 1–200 integers in nums and k between 1 and the number of unique values.', defaultInput: { nums: [1, 1, 1, 2, 2, 3], k: 2 } },
    code: {
      java: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> counts = new HashMap<>();
        for (int value : nums) {
            counts.put(value, counts.getOrDefault(value, 0) + 1);
        }
        List<Integer>[] buckets = new List[nums.length + 1];
        for (Map.Entry<Integer, Integer> entry : counts.entrySet()) {
            int frequency = entry.getValue();
            if (buckets[frequency] == null) {
                buckets[frequency] = new ArrayList<>();
            }
            buckets[frequency].add(entry.getKey());
        }
        int[] answer = new int[k];
        int index = 0;
        for (int frequency = buckets.length - 1; frequency > 0 && index < k; frequency--) {
            if (buckets[frequency] != null) {
                for (int value : buckets[frequency]) {
                    answer[index++] = value;
                    if (index == k) {
                        break;
                    }
                }
            }
        }
        return answer;
    }
}`,
      python: `from collections import defaultdict

class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        counts: dict[int, int] = {}
        for value in nums:
            counts[value] = counts.get(value, 0) + 1
        buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
        for value, frequency in counts.items():
            buckets[frequency].append(value)
        answer = []
        for frequency in range(len(buckets) - 1, 0, -1):
            for value in buckets[frequency]:
                answer.append(value)
                if len(answer) == k:
                    return answer
        return answer`,
      typescript: `function topKFrequent(nums: number[], k: number): number[] {
    const counts = new Map<number, number>();
    for (const value of nums) {
        counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
    for (const [value, frequency] of counts) {
        buckets[frequency].push(value);
    }
    const answer: number[] = [];
    for (let frequency = buckets.length - 1; frequency > 0; frequency--) {
        for (const value of buckets[frequency]) {
            answer.push(value);
            if (answer.length === k) {
                return answer;
            }
        }
    }
    return answer;
}`
    }
  },
  238: {
    statement: 'Build an output array where each position contains the product of every input value except the one at that same position. Do not use division.',
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]', why: 'Each output multiplies the values to the left and right of its index.' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]', why: 'The zero makes all products except its own position zero.' }
    ],
    constraints: ['2 ≤ nums.length ≤ 10⁵', '−30 ≤ nums[i] ≤ 30', 'Each result fits in a 32-bit integer.', 'O(n) time; do not use division.'],
    observation: 'For each index, the answer is the product of its left prefix and right suffix.',
    brute: 'For every index, multiply all other values. This repeats work and takes O(n²) time.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Write the product of values strictly to the left into the output in a forward pass, then multiply by right-side products in a backward pass.',
    why: 'Every other array element belongs to exactly one of the two products combined at an index.',
    time: 'O(n)', space: 'O(1) extra, excluding output', mistakes: ['Do not divide; zeros must work naturally.', 'Use the prefix before including the current value.', 'The output array is excluded from auxiliary-space accounting.'],
    visualizer: { title: 'Build prefix and suffix products', description: 'Fill output values with left products, then multiply in right products.', topLabel: 'PREFIX / SUFFIX PASSES', dataTitle: 'OUTPUT SO FAR', inputHelp: 'Provide 2–200 integers in nums; each result must fit a signed 32-bit integer.', defaultInput: { nums: [1, 2, 3, 4] } },
    code: {
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] answer = new int[nums.length];
        int prefix = 1;
        for (int i = 0; i < nums.length; i++) {
            answer[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
}`,
      python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        answer = [1] * len(nums)
        prefix = 1
        for i, value in enumerate(nums):
            answer[i] = prefix
            prefix *= value
        suffix = 1
        for i in range(len(nums) - 1, -1, -1):
            answer[i] *= suffix
            suffix *= nums[i]
        return answer`,
      typescript: `function productExceptSelf(nums: number[]): number[] {
    const answer = Array<number>(nums.length).fill(1);
    let prefix = 1;
    for (let i = 0; i < nums.length; i++) {
        answer[i] = prefix;
        prefix *= nums[i];
    }
    let suffix = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        answer[i] *= suffix;
        suffix *= nums[i];
    }
    return answer;
}`
    }
  },
  36: {
    statement: 'Check whether the filled cells of a 9 × 9 Sudoku board obey the row, column, and 3 × 3 box uniqueness rules. Empty cells do not need to be solved.',
    examples: [
      { input: 'board = ["53..7....","6..195...",".98....6.","8...6...3","4..8.3..1","7...2...6",".6....28.","...419..5","....8..79"]', output: 'true', why: 'No digit repeats in any row, column, or 3 × 3 box.' },
      { input: 'board = ["83..7....","6..195...",".98....6.","8...6...3","4..8.3..1","7...2...6",".6....28.","...419..5","....8..79"]', output: 'false', why: 'The top-left 3 × 3 box contains two 8s.' }
    ],
    constraints: ['board has exactly 9 rows and 9 columns.', 'Each cell is a digit from 1 to 9 or ".".', 'A valid board is not necessarily solvable.'],
    observation: 'When a filled cell is scanned, its digit must be new in its row, column, and 3 × 3 box.',
    brute: 'For each filled cell, scan the remainder of its row, column, and box for the same digit.',
    bruteTime: 'O(9³)', bruteSpace: 'O(1)',
    optimized: 'Keep a set of digits for each row, column, and box; detect a duplicate while scanning the board once.',
    why: 'A repeated digit violates at least one of the three Sudoku uniqueness rules, and every filled cell is checked against all three.',
    time: 'O(1) for a fixed 9 × 9 board', space: 'O(1) for a fixed 9 × 9 board', mistakes: ['Skip "." cells.', 'Compute a box index as floor(row / 3) × 3 + floor(column / 3).', 'Validity does not mean the puzzle has a solution.'],
    visualizer: { title: 'Validate Sudoku constraints', description: 'Scan filled cells and check their row, column, and 3 × 3 box sets.', topLabel: 'BOARD SCAN', dataTitle: 'ACTIVE CONSTRAINT SETS', inputHelp: 'Provide board as a 9 × 9 array of digit strings or ".".', defaultInput: { board: [['5','3','.','.','7','.','.','.','.'],['6','.','.','1','9','5','.','.','.'],['.','9','8','.','.','.','.','6','.'],['8','.','.','.','6','.','.','.','3'],['4','.','.','8','.','3','.','.','1'],['7','.','.','.','2','.','.','.','6'],['.','6','.','.','.','.','2','8','.'],['.','.','.','4','1','9','.','.','5'],['.','.','.','.','8','.','.','7','9']] } },
    code: {
      java: `class Solution {
    public boolean isValidSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][9];
        boolean[][] columns = new boolean[9][9];
        boolean[][] boxes = new boolean[9][9];
        for (int row = 0; row < 9; row++) {
            for (int column = 0; column < 9; column++) {
                char cell = board[row][column];
                if (cell == '.') {
                    continue;
                }
                int digit = cell - '1';
                int box = (row / 3) * 3 + column / 3;
                if (rows[row][digit] || columns[column][digit] || boxes[box][digit]) {
                    return false;
                }
                rows[row][digit] = true;
                columns[column][digit] = true;
                boxes[box][digit] = true;
            }
        }
        return true;
    }
}`,
      python: `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        rows = [set() for _ in range(9)]
        columns = [set() for _ in range(9)]
        boxes = [set() for _ in range(9)]
        for row in range(9):
            for column in range(9):
                digit = board[row][column]
                if digit == '.':
                    continue
                box = (row // 3) * 3 + column // 3
                if digit in rows[row] or digit in columns[column] or digit in boxes[box]:
                    return False
                rows[row].add(digit)
                columns[column].add(digit)
                boxes[box].add(digit)
        return True`,
      typescript: `function isValidSudoku(board: string[][]): boolean {
    const rows = Array.from({ length: 9 }, () => Array<boolean>(9).fill(false));
    const columns = Array.from({ length: 9 }, () => Array<boolean>(9).fill(false));
    const boxes = Array.from({ length: 9 }, () => Array<boolean>(9).fill(false));
    for (let row = 0; row < 9; row++) {
        for (let column = 0; column < 9; column++) {
            const cell = board[row][column];
            if (cell === '.') {
                continue;
            }
            const digit = cell.charCodeAt(0) - 49;
            const box = Math.floor(row / 3) * 3 + Math.floor(column / 3);
            if (rows[row][digit] || columns[column][digit] || boxes[box][digit]) {
                return false;
            }
            rows[row][digit] = true;
            columns[column][digit] = true;
            boxes[box][digit] = true;
        }
    }
    return true;
}`
    }
  },
  128: {
    statement: 'Find the length of the longest run of consecutive integer values in an unsorted array. The values in a run need not be next to each other in the input.',
    examples: [
      { input: 'nums = [100,4,200,1,3,2]', output: '4', why: 'The longest run is 1, 2, 3, 4.' },
      { input: 'nums = [0,3,7,2,5,8,4,6,0,1]', output: '9', why: 'The values from 0 through 8 form a run.' },
      { input: 'nums = [1,0,1,2]', output: '3', why: 'Duplicates do not extend the run 0, 1, 2.' }
    ],
    constraints: ['0 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i] ≤ 10⁹', 'The algorithm must run in O(n) time.'],
    observation: 'Only start counting at a value whose predecessor is absent; each run is then explored once.',
    brute: 'From each value, repeatedly search the array for its successor. Repeated searches can take O(n²).',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Put values in a set. For each value with no predecessor, count consecutive successors and keep the longest length.',
    why: 'Every consecutive run has exactly one starting value whose predecessor is missing, so the scan does not restart in the middle of a run.',
    time: 'O(n) average', space: 'O(n)', mistakes: ['Start a sequence only when value − 1 is absent.', 'Use a set to ignore duplicates.', 'Return 0 for an empty array.'],
    visualizer: { title: 'Find consecutive runs', description: 'Start only at values whose predecessor is absent, then extend the run.', topLabel: 'SEQUENCE SEARCH', dataTitle: 'VALUE SET / CURRENT RUN', inputHelp: 'Provide up to 200 integer values in nums; an empty array is allowed.', defaultInput: { nums: [100, 4, 200, 1, 3, 2] } },
    code: {
      java: `import java.util.HashSet;
import java.util.Set;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> values = new HashSet<>();
        for (int value : nums) {
            values.add(value);
        }
        int longest = 0;
        for (int value : values) {
            if (!values.contains(value - 1)) {
                int current = value;
                int length = 1;
                while (values.contains(current + 1)) {
                    current++;
                    length++;
                }
                longest = Math.max(longest, length);
            }
        }
        return longest;
    }
}`,
      python: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        values = set(nums)
        longest = 0
        for value in values:
            if value - 1 not in values:
                current = value
                length = 1
                while current + 1 in values:
                    current += 1
                    length += 1
                longest = max(longest, length)
        return longest`,
      typescript: `function longestConsecutive(nums: number[]): number {
    const values = new Set(nums);
    let longest = 0;
    for (const value of values) {
        if (!values.has(value - 1)) {
            let current = value;
            let length = 1;
            while (values.has(current + 1)) {
                current++;
                length++;
            }
            longest = Math.max(longest, length);
        }
    }
    return longest;
}`
    }
  },
  560: {
    statement: 'Count the non-empty contiguous sections of nums whose values add up to k. Negative numbers are allowed.',
    examples: [
      { input: 'nums = [1,1,1], k = 2', output: '2', why: 'The first two and last two values each sum to 2.' },
      { input: 'nums = [1,2,3], k = 3', output: '2', why: 'The sections [1,2] and [3] each sum to 3.' }
    ],
    constraints: ['1 ≤ nums.length ≤ 2 × 10⁴', '−1000 ≤ nums[i] ≤ 1000', '−10⁷ ≤ k ≤ 10⁷'],
    observation: 'If the current prefix sum is p, a previous prefix sum p − k marks a subarray ending here whose sum is k.',
    brute: 'Try every starting index and extend every possible subarray while accumulating its sum.',
    bruteTime: 'O(n²)', bruteSpace: 'O(1)',
    optimized: 'Scan once, keeping a prefix-sum frequency map. Add the count of prefix − k to the answer, then record the current prefix.',
    why: 'Subtracting two prefix sums gives the sum of the elements between them; storing frequencies counts every valid start.',
    time: 'O(n) average', space: 'O(n)', mistakes: ['Seed the map with prefix sum 0 occurring once.', 'Count earlier prefixes before recording the current prefix.', 'Use a prefix map rather than a sliding window because values may be negative.'],
    visualizer: { title: 'Count matching subarrays', description: 'Use prefix-sum frequencies to count target-sum ranges ending at each index.', topLabel: 'PREFIX SUM SCAN', dataTitle: 'PREFIX FREQUENCIES', inputHelp: 'Provide up to 200 integers in nums and integer k.', defaultInput: { nums: [1, 1, 1], k: 2 } },
    code: {
      java: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCounts = new HashMap<>();
        prefixCounts.put(0, 1);
        int prefix = 0;
        int answer = 0;
        for (int value : nums) {
            prefix += value;
            answer += prefixCounts.getOrDefault(prefix - k, 0);
            prefixCounts.put(prefix, prefixCounts.getOrDefault(prefix, 0) + 1);
        }
        return answer;
    }
}`,
      python: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        prefix_counts = {0: 1}
        prefix = 0
        answer = 0
        for value in nums:
            prefix += value
            answer += prefix_counts.get(prefix - k, 0)
            prefix_counts[prefix] = prefix_counts.get(prefix, 0) + 1
        return answer`,
      typescript: `function subarraySum(nums: number[], k: number): number {
    const prefixCounts = new Map<number, number>([[0, 1]]);
    let prefix = 0;
    let answer = 0;
    for (const value of nums) {
        prefix += value;
        answer += prefixCounts.get(prefix - k) ?? 0;
        prefixCounts.set(prefix, (prefixCounts.get(prefix) ?? 0) + 1);
    }
    return answer;
}`
    }
  }
};
