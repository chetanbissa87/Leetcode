(function () {
  'use strict';

  const MAX_ARRAY_TRACE = 200;
  const MAX_STRING_TRACE = 500;

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
  function isIntegerArray(value) {
    return Array.isArray(value) && value.every(Number.isSafeInteger);
  }
  function validate(id, input) {
    if (!isObject(input)) return 'Input must be a JSON object.';
    switch (id) {
      case 1:
        if (!isIntegerArray(input.nums) || input.nums.length < 2 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 2 to 200 integers for a responsive trace.';
        if (!Number.isSafeInteger(input.target) || Math.abs(input.target) > 1000000000 || input.nums.some(value => Math.abs(value) > 1000000000)) return 'nums values and target must be within ±1,000,000,000.';
        let pairCount = 0;
        for (let i = 0; i < input.nums.length; i++) {
          for (let j = i + 1; j < input.nums.length; j++) {
            if (input.nums[i] + input.nums[j] === input.target) pairCount++;
            if (pairCount > 1) return 'Choose nums and target with exactly one matching pair.';
          }
        }
        if (pairCount === 0) return 'Choose nums and target that have a matching pair.';
        return null;
      case 217:
      case 128:
        if (!isIntegerArray(input.nums) || input.nums.length > MAX_ARRAY_TRACE || (id === 217 && input.nums.length < 1)) return 'nums must be an integer array' + (id === 128 ? ' (up to 200 values).' : ' with 1 to 200 values.');
        if (input.nums.some(value => Math.abs(value) > 1000000000)) return 'nums values must be within ±1,000,000,000.';
        return null;
      case 242:
        if (typeof input.s !== 'string' || typeof input.t !== 'string') return 'Provide both s and t as strings.';
        if (input.s.length > MAX_STRING_TRACE || input.t.length > MAX_STRING_TRACE) return 'Strings are limited to 500 characters for an interactive trace.';
        if (input.s.length < 1 || input.t.length < 1 || !/^[a-z]*$/.test(input.s) || !/^[a-z]*$/.test(input.t)) return 's and t must contain lowercase English letters.';
        return null;
      case 49:
        if (!Array.isArray(input.strs) || input.strs.length < 1 || input.strs.length > MAX_ARRAY_TRACE) return 'strs must contain 1 to 200 strings for an interactive trace.';
        if (input.strs.some(word => typeof word !== 'string' || word.length > 100 || !/^[a-z]*$/.test(word))) return 'Each string must be at most 100 lowercase English letters.';
        return null;
      case 347: {
        if (!isIntegerArray(input.nums) || input.nums.length < 1 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 1 to 200 integers for an interactive trace.';
        if (input.nums.some(value => Math.abs(value) > 10000)) return 'nums values must be between −10,000 and 10,000.';
        const distinct = new Set(input.nums).size;
        if (!Number.isInteger(input.k) || input.k < 1 || input.k > distinct) return 'k must be from 1 through the number of distinct values.';
        return null;
      }
      case 238:
        if (!isIntegerArray(input.nums) || input.nums.length < 2 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 2 to 200 integers for an interactive trace.';
        if (input.nums.some(value => value < -30 || value > 30)) return 'nums values must be between −30 and 30.';
        for (let index = 0; index < input.nums.length; index++) {
          let product = 1n;
          for (let other = 0; other < input.nums.length; other++) {
            if (other !== index) product *= BigInt(input.nums[other]);
          }
          if (product < -2147483648n || product > 2147483647n) return 'Each productExceptSelf result must fit in a signed 32-bit integer.';
        }
        return null;
      case 36:
        if (!Array.isArray(input.board) || input.board.length !== 9 || input.board.some(row => !Array.isArray(row) || row.length !== 9)) return 'board must be a 9 × 9 array.';
        if (input.board.some(row => row.some(cell => typeof cell !== 'string' || !/^[1-9.]$/.test(cell)))) return 'Each board cell must be a digit string from 1 to 9 or ".".';
        return null;
      case 560:
        if (!isIntegerArray(input.nums) || input.nums.length < 1 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 1 to 200 integers for an interactive trace.';
        if (input.nums.some(value => value < -1000 || value > 1000)) return 'nums values must be between −1,000 and 1,000.';
        if (!Number.isInteger(input.k) || Math.abs(input.k) > 10000000) return 'k must be an integer between −10,000,000 and 10,000,000.';
        return null;
      default:
        return 'No visualizer is implemented for this problem yet.';
    }
  }
  function makeFrame(explanation, options) {
    return Object.assign({
      explanation: explanation,
      lanes: [],
      highlights: [],
      dataTitle: 'STATE',
      data: [],
      result: null,
      complete: false,
      status: 'RUNNING'
    }, options || {});
  }
  function arrayLane(label, values) {
    return { label: label, values: values };
  }
  function entriesOf(map) {
    return Array.from(map.entries()).map(([key, value]) => key + ' → ' + value);
  }
  function buildTwoSum(input) {
    const seen = new Map();
    const frames = [makeFrame('Input ready. Check each value’s complement against earlier values.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'SEEN VALUES',
      data: []
    })];
    for (let index = 0; index < input.nums.length; index++) {
      const value = input.nums[index];
      const complement = input.target - value;
      if (seen.has(complement)) {
        frames.push(makeFrame('At index ' + index + ', ' + value + ' needs ' + complement + ', already stored at index ' + seen.get(complement) + '.', {
          lanes: [arrayLane('nums', input.nums)],
          highlights: [{ lane: 0, index: seen.get(complement), kind: 'partner', label: 'partner' }, { lane: 0, index: index, kind: 'match', label: 'match' }],
          dataTitle: 'SEEN VALUES',
          data: entriesOf(seen),
          result: [seen.get(complement), index],
          complete: true,
          status: 'FOUND'
        }));
        break;
      }
      seen.set(value, index);
      frames.push(makeFrame('Index ' + index + ': complement ' + complement + ' is not stored, so add ' + value + ' → ' + index + ' to the map.', {
        lanes: [arrayLane('nums', input.nums)],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'i' }],
        dataTitle: 'SEEN VALUES',
        data: entriesOf(seen)
      }));
    }
    return frames;
  }
  function buildContainsDuplicate(input) {
    const seen = new Set();
    const frames = [makeFrame('Start with an empty set. Each scanned value is either new or a duplicate.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'SEEN SET',
      data: []
    })];
    for (let index = 0; index < input.nums.length; index++) {
      const value = input.nums[index];
      if (seen.has(value)) {
        frames.push(makeFrame(value + ' is already in the set. The array contains a duplicate.', {
          lanes: [arrayLane('nums', input.nums)],
          highlights: [{ lane: 0, index: index, kind: 'match', label: 'repeat' }],
          dataTitle: 'SEEN SET',
          data: Array.from(seen, String),
          result: true,
          complete: true,
          status: 'DUPLICATE'
        }));
        return frames;
      }
      seen.add(value);
      frames.push(makeFrame('Add ' + value + ' to the set; no duplicate has appeared yet.', {
        lanes: [arrayLane('nums', input.nums)],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'scan' }],
        dataTitle: 'SEEN SET',
        data: Array.from(seen, String)
      }));
    }
    frames[frames.length - 1].result = false;
    frames[frames.length - 1].complete = true;
    frames[frames.length - 1].status = 'ALL DISTINCT';
    frames[frames.length - 1].explanation = 'The scan finished without finding a repeated value.';
    return frames;
  }
  function buildAnagram(input) {
    const frames = [makeFrame('Compare matching positions by adding one count for s and subtracting one for t.', {
      lanes: [arrayLane('s', Array.from(input.s)), arrayLane('t', Array.from(input.t))],
      dataTitle: 'NON-ZERO COUNT DIFFERENCES',
      data: []
    })];
    if (input.s.length !== input.t.length) {
      frames.push(makeFrame('The strings have different lengths, so their character counts cannot match.', {
        lanes: [arrayLane('s', Array.from(input.s)), arrayLane('t', Array.from(input.t))],
        result: false,
        complete: true,
        status: 'NOT ANAGRAMS'
      }));
      return frames;
    }
    const counts = Array(26).fill(0);
    for (let index = 0; index < input.s.length; index++) {
      counts[input.s.charCodeAt(index) - 97]++;
      counts[input.t.charCodeAt(index) - 97]--;
      const differences = counts.map((count, letter) => count ? String.fromCharCode(97 + letter) + ': ' + (count > 0 ? '+' : '') + count : null).filter(Boolean);
      frames.push(makeFrame('Position ' + index + ': add "' + input.s[index] + '" from s and subtract "' + input.t[index] + '" from t.', {
        lanes: [arrayLane('s', Array.from(input.s)), arrayLane('t', Array.from(input.t))],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 's' }, { lane: 1, index: index, kind: 'active', label: 't' }],
        dataTitle: 'NON-ZERO COUNT DIFFERENCES',
        data: differences
      }));
    }
    const isAnagram = counts.every(count => count === 0);
    frames.push(makeFrame(isAnagram ? 'All 26 character counts are zero, so the strings are anagrams.' : 'At least one character count is non-zero, so the strings are not anagrams.', {
      lanes: [arrayLane('s', Array.from(input.s)), arrayLane('t', Array.from(input.t))],
      dataTitle: 'NON-ZERO COUNT DIFFERENCES',
      data: counts.map((count, letter) => count ? String.fromCharCode(97 + letter) + ': ' + (count > 0 ? '+' : '') + count : null).filter(Boolean),
      result: isAnagram,
      complete: true,
      status: isAnagram ? 'ANAGRAMS' : 'NOT ANAGRAMS'
    }));
    return frames;
  }
  function wordSignature(word) {
    const counts = Array(26).fill(0);
    for (const letter of word) counts[letter.charCodeAt(0) - 97]++;
    return counts.join(',');
  }
  function displayWordSignature(word) {
    const counts = Array(26).fill(0);
    for (const letter of word) counts[letter.charCodeAt(0) - 97]++;
    const parts = counts.map((count, index) => count ? String.fromCharCode(97 + index) + ':' + count : null).filter(Boolean);
    return parts.length ? parts.join(' ') : '(empty string)';
  }
  function buildGroupAnagrams(input) {
    const groups = new Map();
    const frames = [makeFrame('For each word, count its letters. Words with the same count signature share a group.', {
      lanes: [arrayLane('strs', input.strs)],
      dataTitle: 'SIGNATURE GROUPS',
      data: []
    })];
    for (let index = 0; index < input.strs.length; index++) {
      const word = input.strs[index];
      const signature = wordSignature(word);
      const group = groups.get(signature) || [];
      group.push(word);
      groups.set(signature, group);
      frames.push(makeFrame('The signature for "' + word + '" matches ' + group.length + ' word(s) in its group.', {
        lanes: [arrayLane('strs', input.strs)],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'word' }],
        dataTitle: 'SIGNATURE GROUPS',
        data: Array.from(groups.values(), values => displayWordSignature(values[0]) + ' → [' + values.map(value => '"' + value + '"').join(', ') + ']')
      }));
    }
    frames[frames.length - 1].result = Array.from(groups.values());
    frames[frames.length - 1].complete = true;
    frames[frames.length - 1].status = 'GROUPED';
    return frames;
  }
  function buildTopK(input) {
    const counts = new Map();
    const frames = [makeFrame('Count how often each distinct value occurs.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'FREQUENCIES',
      data: []
    })];
    for (let index = 0; index < input.nums.length; index++) {
      const value = input.nums[index];
      counts.set(value, (counts.get(value) || 0) + 1);
      frames.push(makeFrame('Count ' + value + ': it now occurs ' + counts.get(value) + ' time(s).', {
        lanes: [arrayLane('nums', input.nums)],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'scan' }],
        dataTitle: 'FREQUENCIES',
        data: entriesOf(counts)
      }));
    }
    const buckets = Array.from({ length: input.nums.length + 1 }, () => []);
    counts.forEach((frequency, value) => buckets[frequency].push(value));
    frames.push(makeFrame('Place each distinct value into the bucket matching its frequency.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'BUCKETS BY FREQUENCY',
      data: buckets.map((values, frequency) => values.length ? 'frequency ' + frequency + ': [' + values.join(', ') + ']' : null).filter(Boolean)
    }));
    const answer = [];
    for (let frequency = buckets.length - 1; frequency > 0 && answer.length < input.k; frequency--) {
      for (const value of buckets[frequency]) {
        answer.push(value);
        frames.push(makeFrame('Take ' + value + ' from frequency bucket ' + frequency + ' (' + answer.length + ' of ' + input.k + ' selected).', {
          lanes: [arrayLane('nums', input.nums), arrayLane('top k so far', answer.slice())],
          dataTitle: 'BUCKETS BY FREQUENCY',
          data: buckets.map((values, bucketFrequency) => values.length ? 'frequency ' + bucketFrequency + ': [' + values.join(', ') + ']' : null).filter(Boolean)
        }));
        if (answer.length === input.k) break;
      }
    }
    frames[frames.length - 1].result = answer;
    frames[frames.length - 1].complete = true;
    frames[frames.length - 1].status = 'TOP K FOUND';
    return frames;
  }
  function buildProduct(input) {
    const answer = Array(input.nums.length).fill(1);
    let prefix = 1;
    let suffix = 1;
    const frames = [makeFrame('Initialize output values to 1. The first pass stores products to the left.', {
      lanes: [arrayLane('nums', input.nums), arrayLane('output', answer.slice())],
      dataTitle: 'PREFIX / SUFFIX PRODUCTS',
      data: ['prefix = 1', 'suffix = 1']
    })];
    for (let index = 0; index < input.nums.length; index++) {
      answer[index] = prefix;
      prefix *= input.nums[index];
      frames.push(makeFrame('Left pass at index ' + index + ': write the product before this position, then include nums[' + index + '] in the prefix.', {
        lanes: [arrayLane('nums', input.nums), arrayLane('output', answer.slice())],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'i' }, { lane: 1, index: index, kind: 'active', label: 'left' }],
        dataTitle: 'PREFIX / SUFFIX PRODUCTS',
        data: ['prefix after index ' + index + ' = ' + prefix, 'suffix = ' + suffix]
      }));
    }
    for (let index = input.nums.length - 1; index >= 0; index--) {
      answer[index] *= suffix;
      suffix *= input.nums[index];
      frames.push(makeFrame('Right pass at index ' + index + ': multiply by the product to the right, then extend the suffix.', {
        lanes: [arrayLane('nums', input.nums), arrayLane('output', answer.slice())],
        highlights: [{ lane: 0, index: index, kind: 'current', label: 'i' }, { lane: 1, index: index, kind: 'match', label: 'result' }],
        dataTitle: 'PREFIX / SUFFIX PRODUCTS',
        data: ['prefix products stored in output', 'suffix after index ' + index + ' = ' + suffix]
      }));
    }
    frames[frames.length - 1].result = answer.slice();
    frames[frames.length - 1].complete = true;
    frames[frames.length - 1].status = 'PRODUCTS COMPLETE';
    return frames;
  }
  function buildSudoku(input) {
    const board = input.board.map(row => row.slice());
    const rows = Array.from({ length: 9 }, () => new Map());
    const columns = Array.from({ length: 9 }, () => new Map());
    const boxes = Array.from({ length: 9 }, () => new Map());
    const frames = [makeFrame('Scan filled cells from top-left to bottom-right. Check the row, column, and 3 × 3 box.', {
      board: board,
      dataTitle: 'ACTIVE CONSTRAINT SETS',
      data: ['Rows: 9 sets', 'Columns: 9 sets', 'Boxes: 9 sets']
    })];
    for (let row = 0; row < 9; row++) {
      for (let column = 0; column < 9; column++) {
        const digit = board[row][column];
        if (digit === '.') continue;
        const box = Math.floor(row / 3) * 3 + Math.floor(column / 3);
        const previous = rows[row].get(digit) || columns[column].get(digit) || boxes[box].get(digit);
        if (previous) {
          frames.push(makeFrame('Digit ' + digit + ' repeats: the current cell conflicts with an earlier filled cell.', {
            board: board,
            currentCell: [row, column],
            duplicateCell: previous,
            dataTitle: 'DUPLICATE FOUND',
            data: ['row ' + (row + 1), 'column ' + (column + 1), 'box ' + (box + 1)],
            result: false,
            complete: true,
            status: 'INVALID BOARD'
          }));
          return frames;
        }
        const cell = [row, column];
        rows[row].set(digit, cell);
        columns[column].set(digit, cell);
        boxes[box].set(digit, cell);
        frames.push(makeFrame('Cell (' + (row + 1) + ', ' + (column + 1) + ') contains ' + digit + ', new in its row, column, and box.', {
          board: board,
          currentCell: cell,
          dataTitle: 'ACTIVE CONSTRAINT SETS',
          data: ['row ' + (row + 1) + ': ' + Array.from(rows[row].keys()).join(' '), 'column ' + (column + 1) + ': ' + Array.from(columns[column].keys()).join(' '), 'box ' + (box + 1) + ': ' + Array.from(boxes[box].keys()).join(' ')]
        }));
      }
    }
    frames.push(makeFrame('Every filled cell passed all three uniqueness checks.', {
      board: board,
      dataTitle: 'BOARD CHECKED',
      data: ['Each row has no repeated digit.', 'Each column has no repeated digit.', 'Each 3 × 3 box has no repeated digit.'],
      result: true,
      complete: true,
      status: 'VALID BOARD'
    }));
    return frames;
  }
  function buildLongestConsecutive(input) {
    const values = new Set(input.nums);
    let longest = 0;
    const frames = [makeFrame('Put values in a set. Only values without a predecessor can start a consecutive run.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'SET / LONGEST RUN',
      data: ['unique values = ' + values.size, 'longest = 0']
    })];
    for (const value of values) {
      if (values.has(value - 1)) {
        frames.push(makeFrame(value + ' is not a sequence start because ' + (value - 1) + ' exists; skip it.', {
          lanes: [arrayLane('nums', input.nums)],
          highlights: [{ lane: 0, index: input.nums.indexOf(value), kind: 'seen', label: 'skip' }],
          dataTitle: 'SET / LONGEST RUN',
          data: ['candidate = ' + value, 'predecessor exists', 'longest = ' + longest]
        }));
        continue;
      }
      let end = value;
      const run = [value];
      frames.push(makeFrame(value + ' starts a run because its predecessor is absent.', {
        lanes: [arrayLane('nums', input.nums), arrayLane('current run', run.slice())],
        highlights: [{ lane: 0, index: input.nums.indexOf(value), kind: 'current', label: 'start' }],
        dataTitle: 'SET / LONGEST RUN',
        data: ['start = ' + value, 'run length = 1', 'longest = ' + longest]
      }));
      while (values.has(end + 1)) {
        end++;
        run.push(end);
        longest = Math.max(longest, run.length);
        frames.push(makeFrame(end + ' continues the run; its length is now ' + run.length + '.', {
          lanes: [arrayLane('nums', input.nums), arrayLane('current run', run.slice())],
          highlights: [{ lane: 0, index: input.nums.indexOf(end), kind: 'match', label: 'in run' }],
          dataTitle: 'SET / LONGEST RUN',
          data: ['current run = ' + run.join(', '), 'run length = ' + run.length, 'longest = ' + longest]
        }));
      }
      longest = Math.max(longest, run.length);
    }
    frames.push(makeFrame(input.nums.length ? 'All sequence starts have been checked. The longest consecutive run has length ' + longest + '.' : 'The input is empty, so no consecutive run exists.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'SET / LONGEST RUN',
      data: ['unique values = ' + values.size, 'longest = ' + longest],
      result: longest,
      complete: true,
      status: 'LONGEST LENGTH'
    }));
    return frames;
  }
  function buildSubarraySum(input) {
    const prefixCounts = new Map([[0, 1]]);
    let prefix = 0;
    let answer = 0;
    const frames = [makeFrame('Start with prefix sum 0 seen once. For each value, look for an earlier prefix equal to current − k.', {
      lanes: [arrayLane('nums', input.nums)],
      dataTitle: 'PREFIX FREQUENCIES',
      data: ['0 → 1']
    })];
    for (let index = 0; index < input.nums.length; index++) {
      prefix += input.nums[index];
      const needed = prefix - input.k;
      const matches = prefixCounts.get(needed) || 0;
      answer += matches;
      prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1);
      frames.push(makeFrame('Index ' + index + ': prefix = ' + prefix + ', so ' + matches + ' earlier prefix sum(s) equal ' + needed + '. Add them to the count.', {
        lanes: [arrayLane('nums', input.nums)],
        highlights: [{ lane: 0, index: index, kind: matches ? 'match' : 'current', label: matches ? matches + ' match' : 'scan' }],
        dataTitle: 'PREFIX FREQUENCIES',
        data: entriesOf(prefixCounts),
        extra: ['need prefix ' + needed, 'subarrays counted = ' + answer]
      }));
    }
    frames[frames.length - 1].result = answer;
    frames[frames.length - 1].complete = true;
    frames[frames.length - 1].status = 'SUBARRAYS FOUND';
    return frames;
  }

  window.ARRAY_HASHING_TRACE = {
    validate: validate,
    build: function (id, input) {
      const error = validate(id, input);
      if (error) throw new Error(error);
      switch (id) {
        case 1: return buildTwoSum(input);
        case 217: return buildContainsDuplicate(input);
        case 242: return buildAnagram(input);
        case 49: return buildGroupAnagrams(input);
        case 347: return buildTopK(input);
        case 238: return buildProduct(input);
        case 36: return buildSudoku(input);
        case 128: return buildLongestConsecutive(input);
        case 560: return buildSubarraySum(input);
        default: throw new Error('No trace generator for problem ' + id + '.');
      }
    }
  };
  window.PROBLEM_TRACES = window.PROBLEM_TRACES || {};
  [1, 217, 242, 49, 347, 238, 36, 128, 560].forEach(function (id) {
    window.PROBLEM_TRACES[id] = {
      validate: function (input) { return validate(id, input); },
      build: function (input) { return window.ARRAY_HASHING_TRACE.build(id, input); }
    };
  });
})();
