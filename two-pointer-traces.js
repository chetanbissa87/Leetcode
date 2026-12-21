(function () {
  'use strict';

  const MAX_ARRAY_TRACE = 200;
  const MAX_TRIPLE_TRACE = 60;

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
  function isIntegerArray(value) {
    return Array.isArray(value) && value.every(Number.isSafeInteger);
  }
  function validate(id, input) {
    if (!isObject(input)) return 'Input must be a JSON object.';
    switch (id) {
      case 125:
        if (typeof input.s !== 'string' || input.s.length < 1 || input.s.length > 500) return 's must be a string with 1 to 500 printable ASCII characters for the trace.';
        if (Array.from(input.s).some(function (char) { return char.charCodeAt(0) < 32 || char.charCodeAt(0) > 126; })) return 's must contain printable ASCII characters.';
        return null;
      case 283:
        if (!isIntegerArray(input.nums) || input.nums.length < 1 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 1 to 200 integers for the trace.';
        if (input.nums.some(function (value) { return value < -2147483648 || value > 2147483647; })) return 'nums values must fit in a signed 32-bit integer.';
        return null;
      case 167: {
        if (!isIntegerArray(input.numbers) || input.numbers.length < 2 || input.numbers.length > MAX_ARRAY_TRACE) return 'numbers must contain 2 to 200 integers for the trace.';
        if (input.numbers.some(function (value, index) { return value < -1000 || value > 1000 || (index > 0 && value < input.numbers[index - 1]); })) return 'numbers must be sorted in non-decreasing order, with values from −1,000 to 1,000.';
        if (!Number.isSafeInteger(input.target) || input.target < -1000 || input.target > 1000) return 'target must be an integer from −1,000 to 1,000.';
        let matches = 0;
        for (let left = 0; left < input.numbers.length; left++) {
          for (let right = left + 1; right < input.numbers.length; right++) {
            if (input.numbers[left] + input.numbers[right] === input.target && ++matches > 1) return 'Choose numbers and target with exactly one matching pair.';
          }
        }
        if (matches !== 1) return 'Choose numbers and target with exactly one matching pair.';
        return null;
      }
      case 15:
        if (!isIntegerArray(input.nums) || input.nums.length < 3 || input.nums.length > MAX_TRIPLE_TRACE) return 'nums must contain 3 to 60 integers for a responsive trace.';
        if (input.nums.some(function (value) { return value < -100000 || value > 100000; })) return 'nums values must be between −100,000 and 100,000.';
        return null;
      case 16:
        if (!isIntegerArray(input.nums) || input.nums.length < 3 || input.nums.length > MAX_TRIPLE_TRACE) return 'nums must contain 3 to 60 integers for a responsive trace.';
        if (input.nums.some(function (value) { return value < -1000 || value > 1000; })) return 'nums values must be between −1,000 and 1,000.';
        if (!Number.isSafeInteger(input.target) || input.target < -10000 || input.target > 10000) return 'target must be an integer from −10,000 to 10,000.';
        return null;
      case 11:
        if (!isIntegerArray(input.height) || input.height.length < 2 || input.height.length > MAX_ARRAY_TRACE) return 'height must contain 2 to 200 integers for the trace.';
        if (input.height.some(function (value) { return value < 0 || value > 10000; })) return 'height values must be from 0 to 10,000.';
        return null;
      case 75:
        if (!isIntegerArray(input.nums) || input.nums.length < 1 || input.nums.length > MAX_ARRAY_TRACE) return 'nums must contain 1 to 200 values for the trace.';
        if (input.nums.some(function (value) { return value !== 0 && value !== 1 && value !== 2; })) return 'Every nums value must be 0, 1, or 2.';
        return null;
      case 42:
        if (!isIntegerArray(input.height) || input.height.length < 1 || input.height.length > MAX_ARRAY_TRACE) return 'height must contain 1 to 200 integers for the trace.';
        if (input.height.some(function (value) { return value < 0 || value > 100000; })) return 'height values must be from 0 to 100,000.';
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
  function lane(label, values) {
    return { label: label, values: values };
  }
  function marks(laneIndex, pointers) {
    return pointers.filter(function (pointer) {
      return pointer.index >= 0 && pointer.index < pointer.length;
    }).map(function (pointer) {
      return { lane: laneIndex, index: pointer.index, kind: pointer.kind || 'current', label: pointer.label };
    });
  }
  function stateData(values) {
    return values.map(function (entry) { return entry[0] + ' = ' + entry[1]; });
  }
  function isAlphaNumeric(char) {
    return /[a-z0-9]/i.test(char);
  }
  function buildPalindrome(input) {
    const chars = Array.from(input.s);
    let left = 0;
    let right = chars.length - 1;
    const frames = [makeFrame('Start with pointers at the outside of the string. Ignore punctuation and spaces.', {
      lanes: [lane('characters', chars)],
      dataTitle: 'POINTER STATE',
      data: stateData([['left', left], ['right', right]])
    })];
    while (left < right) {
      if (!isAlphaNumeric(chars[left])) {
        frames.push(makeFrame('Skip "' + chars[left] + '" at index ' + left + ' because it is not a letter or digit.', {
          lanes: [lane('characters', chars)],
          highlights: marks(0, [{ index: left, length: chars.length, label: 'skip', kind: 'seen' }]),
          dataTitle: 'POINTER STATE',
          data: stateData([['left', left], ['right', right]])
        }));
        left++;
        continue;
      }
      if (!isAlphaNumeric(chars[right])) {
        frames.push(makeFrame('Skip "' + chars[right] + '" at index ' + right + ' because it is not a letter or digit.', {
          lanes: [lane('characters', chars)],
          highlights: marks(0, [{ index: right, length: chars.length, label: 'skip', kind: 'seen' }]),
          dataTitle: 'POINTER STATE',
          data: stateData([['left', left], ['right', right]])
        }));
        right--;
        continue;
      }
      const matches = chars[left].toLowerCase() === chars[right].toLowerCase();
      frames.push(makeFrame('Compare "' + chars[left] + '" with "' + chars[right] + '" without case sensitivity. ' + (matches ? 'They match, so move both pointers inward.' : 'They differ, so the string is not a palindrome.'), {
        lanes: [lane('characters', chars)],
        highlights: marks(0, [
          { index: left, length: chars.length, label: 'left', kind: matches ? 'match' : 'current' },
          { index: right, length: chars.length, label: 'right', kind: matches ? 'match' : 'current' }
        ]),
        dataTitle: 'POINTER STATE',
        data: stateData([['left', left], ['right', right], ['normalized equal', matches]])
      }));
      if (!matches) {
        frames.push(makeFrame('A pair of relevant characters differs. The sequence is not a palindrome.', {
          lanes: [lane('characters', chars)],
          dataTitle: 'CHECK RESULT',
          data: ['mismatch at ' + left + ' and ' + right],
          result: false,
          complete: true,
          status: 'NOT A PALINDROME'
        }));
        return frames;
      }
      left++;
      right--;
    }
    frames.push(makeFrame('All mirrored alphanumeric characters match. The sequence is a palindrome.', {
      lanes: [lane('characters', chars)],
      dataTitle: 'CHECK RESULT',
      data: ['left = ' + left, 'right = ' + right],
      result: true,
      complete: true,
      status: 'PALINDROME'
    }));
    return frames;
  }
  function buildMoveZeroes(input) {
    const values = input.nums.slice();
    let write = 0;
    const frames = [makeFrame('The scan pointer finds each non-zero value; the write pointer marks its next stable destination.', {
      lanes: [lane('nums', values)],
      dataTitle: 'READ / WRITE POINTERS',
      data: stateData([['write', write]])
    })];
    for (let scan = 0; scan < values.length; scan++) {
      if (values[scan] !== 0) {
        const from = values[scan];
        const displaced = values[write];
        values[write] = from;
        values[scan] = displaced;
        frames.push(makeFrame('nums[' + scan + '] is non-zero. Swap it into write position ' + write + ' and advance write.', {
          lanes: [lane('nums', values)],
          highlights: marks(0, [
            { index: scan, length: values.length, label: 'scan', kind: 'match' },
            { index: write, length: values.length, label: 'write', kind: 'current' }
          ]),
          dataTitle: 'READ / WRITE POINTERS',
          data: stateData([['scan', scan], ['write after write', write + 1]])
        }));
        write++;
      } else {
        frames.push(makeFrame('nums[' + scan + '] is zero. Leave it in place for now; the write pointer does not move.', {
          lanes: [lane('nums', values)],
          highlights: marks(0, [
            { index: scan, length: values.length, label: 'zero', kind: 'seen' },
            { index: write, length: values.length, label: 'write', kind: 'current' }
          ]),
          dataTitle: 'READ / WRITE POINTERS',
          data: stateData([['scan', scan], ['write', write]])
        }));
      }
    }
    frames.push(makeFrame('Every non-zero value has been stably compacted. The remaining suffix contains zeroes.', {
      lanes: [lane('nums', values)],
      dataTitle: 'FINAL ARRAY',
      data: ['non-zero values = ' + write, 'zeroes = ' + (values.length - write)],
      result: values,
      complete: true,
      status: 'ARRAY UPDATED'
    }));
    return frames;
  }
  function buildTwoSumSorted(input) {
    let left = 0;
    let right = input.numbers.length - 1;
    const frames = [makeFrame('Start with the smallest and largest values. Sorted order tells which pointer to move.', {
      lanes: [lane('numbers', input.numbers)],
      dataTitle: 'POINTERS / SUM',
      data: stateData([['target', input.target], ['left', left], ['right', right]])
    })];
    while (left < right) {
      const sum = input.numbers[left] + input.numbers[right];
      if (sum === input.target) {
        const answer = [left + 1, right + 1];
        frames.push(makeFrame(input.numbers[left] + ' + ' + input.numbers[right] + ' = ' + input.target + '. Return the one-based positions.', {
          lanes: [lane('numbers', input.numbers)],
          highlights: marks(0, [
            { index: left, length: input.numbers.length, label: 'left', kind: 'match' },
            { index: right, length: input.numbers.length, label: 'right', kind: 'match' }
          ]),
          dataTitle: 'PAIR FOUND',
          data: stateData([['sum', sum], ['one-based positions', answer.join(', ')]])
        }));
        frames.push(makeFrame('The unique pair has been found.', {
          lanes: [lane('numbers', input.numbers)],
          dataTitle: 'ONE-BASED INDICES',
          data: ['left index = ' + answer[0], 'right index = ' + answer[1]],
          result: answer,
          complete: true,
          status: 'PAIR FOUND'
        }));
        return frames;
      }
      const shouldMoveLeft = sum < input.target;
      frames.push(makeFrame('Current sum is ' + sum + (shouldMoveLeft ? ', below target. Move left right to increase the sum.' : ', above target. Move right left to decrease the sum.'), {
        lanes: [lane('numbers', input.numbers)],
        highlights: marks(0, [
          { index: left, length: input.numbers.length, label: 'left', kind: 'current' },
          { index: right, length: input.numbers.length, label: 'right', kind: 'current' }
        ]),
        dataTitle: 'POINTERS / SUM',
        data: stateData([['sum', sum], ['target', input.target], ['move', shouldMoveLeft ? 'left →' : '← right']])
      }));
      if (shouldMoveLeft) left++;
      else right--;
    }
    throw new Error('Validated Two Sum II input did not produce a pair.');
  }
  function buildThreeSum(input) {
    const values = input.nums.slice().sort(function (a, b) { return a - b; });
    const answer = [];
    const frames = [makeFrame('Sort a copy of nums. For each fixed value, use two pointers to locate pairs with the required remaining sum.', {
      lanes: [lane('sorted nums', values)],
      dataTitle: 'FIXED VALUE / TRIPLETS',
      data: ['triplets found = 0']
    })];
    for (let i = 0; i < values.length - 2; i++) {
      if (i > 0 && values[i] === values[i - 1]) {
        frames.push(makeFrame('Skip repeated fixed value ' + values[i] + ' so this set of triplets is not generated twice.', {
          lanes: [lane('sorted nums', values)],
          highlights: marks(0, [{ index: i, length: values.length, label: 'duplicate i', kind: 'seen' }]),
          dataTitle: 'FIXED VALUE / TRIPLETS',
          data: ['fixed value = ' + values[i], 'triplets found = ' + answer.length]
        }));
        continue;
      }
      let left = i + 1;
      let right = values.length - 1;
      while (left < right) {
        const sum = values[i] + values[left] + values[right];
        const triplet = [values[i], values[left], values[right]];
        if (sum === 0) {
          answer.push(triplet);
          frames.push(makeFrame(triplet.join(' + ') + ' = 0. Record this distinct triplet, then move both pointers.', {
            lanes: [lane('sorted nums', values)],
            highlights: marks(0, [
              { index: i, length: values.length, label: 'i', kind: 'current' },
              { index: left, length: values.length, label: 'left', kind: 'match' },
              { index: right, length: values.length, label: 'right', kind: 'match' }
            ]),
            dataTitle: 'FIXED VALUE / TRIPLETS',
            data: ['fixed value = ' + values[i]].concat(answer.map(function (item) { return '[' + item.join(', ') + ']'; }))
          }));
          left++;
          right--;
          while (left < right && values[left] === values[left - 1]) {
            frames.push(makeFrame('Skip duplicate left value ' + values[left] + ' to keep the result unique.', {
              lanes: [lane('sorted nums', values)],
              highlights: marks(0, [{ index: left, length: values.length, label: 'duplicate', kind: 'seen' }]),
              dataTitle: 'FIXED VALUE / TRIPLETS',
              data: ['fixed value = ' + values[i], 'triplets found = ' + answer.length]
            }));
            left++;
          }
          while (left < right && values[right] === values[right + 1]) {
            frames.push(makeFrame('Skip duplicate right value ' + values[right] + ' to keep the result unique.', {
              lanes: [lane('sorted nums', values)],
              highlights: marks(0, [{ index: right, length: values.length, label: 'duplicate', kind: 'seen' }]),
              dataTitle: 'FIXED VALUE / TRIPLETS',
              data: ['fixed value = ' + values[i], 'triplets found = ' + answer.length]
            }));
            right--;
          }
        } else {
          const moveLeft = sum < 0;
          frames.push(makeFrame('The current triple sums to ' + sum + (moveLeft ? ', below zero. Increase the left value.' : ', above zero. Decrease the right value.'), {
            lanes: [lane('sorted nums', values)],
            highlights: marks(0, [
              { index: i, length: values.length, label: 'i', kind: 'current' },
              { index: left, length: values.length, label: 'left', kind: 'current' },
              { index: right, length: values.length, label: 'right', kind: 'current' }
            ]),
            dataTitle: 'FIXED VALUE / TRIPLETS',
            data: ['sum = ' + sum, 'triplets found = ' + answer.length]
          }));
          if (moveLeft) left++;
          else right--;
        }
      }
    }
    frames.push(makeFrame('All distinct fixed values and pointer pairs have been checked.', {
      lanes: [lane('sorted nums', values)],
      dataTitle: 'DISTINCT TRIPLETS',
      data: answer.length ? answer.map(function (item) { return '[' + item.join(', ') + ']'; }) : ['no zero-sum triplets'],
      result: answer,
      complete: true,
      status: 'TRIPLETS FOUND'
    }));
    return frames;
  }
  function buildThreeSumClosest(input) {
    const values = input.nums.slice().sort(function (a, b) { return a - b; });
    let closest = values[0] + values[1] + values[2];
    const frames = [makeFrame('Sort a copy of nums, initialize the best sum, then fix one value and scan pairs.', {
      lanes: [lane('sorted nums', values)],
      dataTitle: 'CURRENT BEST',
      data: stateData([['target', input.target], ['closest sum', closest], ['difference', Math.abs(closest - input.target)]])
    })];
    for (let i = 0; i < values.length - 2; i++) {
      let left = i + 1;
      let right = values.length - 1;
      while (left < right) {
        const sum = values[i] + values[left] + values[right];
        if (Math.abs(sum - input.target) < Math.abs(closest - input.target)) closest = sum;
        const exact = sum === input.target;
        frames.push(makeFrame('The triple sums to ' + sum + '. ' + (exact ? 'It equals target, so the search can stop.' : 'Keep the closer of this sum and the current best, then move a pointer toward target.'), {
          lanes: [lane('sorted nums', values)],
          highlights: marks(0, [
            { index: i, length: values.length, label: 'i', kind: 'current' },
            { index: left, length: values.length, label: 'left', kind: exact ? 'match' : 'current' },
            { index: right, length: values.length, label: 'right', kind: exact ? 'match' : 'current' }
          ]),
          dataTitle: 'CURRENT BEST',
          data: stateData([['sum', sum], ['target', input.target], ['closest sum', closest], ['difference', Math.abs(closest - input.target)]])
        }));
        if (exact) {
          frames.push(makeFrame('An exact target sum is the best possible result.', {
            lanes: [lane('sorted nums', values)],
            dataTitle: 'CLOSEST SUM',
            data: ['target = ' + input.target],
            result: sum,
            complete: true,
            status: 'EXACT MATCH'
          }));
          return frames;
        }
        if (sum < input.target) left++;
        else right--;
      }
    }
    frames.push(makeFrame('All candidate pointer pairs have been checked. Return the sum with the smallest target difference.', {
      lanes: [lane('sorted nums', values)],
      dataTitle: 'CLOSEST SUM',
      data: stateData([['target', input.target], ['difference', Math.abs(closest - input.target)]]),
      result: closest,
      complete: true,
      status: 'CLOSEST SUM'
    }));
    return frames;
  }
  function buildMaxArea(input) {
    let left = 0;
    let right = input.height.length - 1;
    let best = 0;
    const frames = [makeFrame('Begin with the widest container. Its water level is limited by the shorter boundary.', {
      lanes: [lane('heights', input.height)],
      dataTitle: 'AREA CHECKS',
      data: ['best area = 0']
    })];
    while (left < right) {
      const width = right - left;
      const limitingHeight = Math.min(input.height[left], input.height[right]);
      const area = width * limitingHeight;
      best = Math.max(best, area);
      const moveLeft = input.height[left] <= input.height[right];
      frames.push(makeFrame('Width ' + width + ' × limiting height ' + limitingHeight + ' = ' + area + '. Move the ' + (moveLeft ? 'left' : 'right') + ' pointer at the shorter boundary.', {
        lanes: [lane('heights', input.height)],
        highlights: marks(0, [
          { index: left, length: input.height.length, label: 'left', kind: 'current' },
          { index: right, length: input.height.length, label: 'right', kind: 'current' }
        ]),
        dataTitle: 'AREA CHECKS',
        data: stateData([['width', width], ['limiting height', limitingHeight], ['current area', area], ['best area', best]])
      }));
      if (moveLeft) left++;
      else right--;
    }
    frames.push(makeFrame('Every pointer pair that could improve the result has been ruled out.', {
      lanes: [lane('heights', input.height)],
      dataTitle: 'MAXIMUM AREA',
      data: ['best area = ' + best],
      result: best,
      complete: true,
      status: 'MAXIMUM AREA'
    }));
    return frames;
  }
  function buildSortColors(input) {
    const values = input.nums.slice();
    let low = 0;
    let mid = 0;
    let high = values.length - 1;
    const frames = [makeFrame('The unsorted region is between mid and high. Values before low are 0; values after high are 2.', {
      lanes: [lane('colors', values)],
      dataTitle: 'PARTITION BOUNDARIES',
      data: stateData([['low', low], ['mid', mid], ['high', high]])
    })];
    while (mid <= high) {
      const color = values[mid];
      let explanation;
      const pointers = [
        { index: low, length: values.length, label: 'low', kind: 'seen' },
        { index: mid, length: values.length, label: 'mid', kind: 'current' },
        { index: high, length: values.length, label: 'high', kind: 'seen' }
      ];
      if (color === 0) {
        const displaced = values[low];
        values[low] = values[mid];
        values[mid] = displaced;
        explanation = 'mid points to 0. Swap it into the low region and advance both low and mid.';
        low++;
        mid++;
      } else if (color === 1) {
        explanation = 'mid points to 1, which belongs in the middle region. Advance mid.';
        mid++;
      } else {
        const displaced = values[high];
        values[high] = values[mid];
        values[mid] = displaced;
        explanation = 'mid points to 2. Swap it into the high region and move high; inspect the incoming value next.';
        high--;
      }
      frames.push(makeFrame(explanation, {
        lanes: [lane('colors', values)],
        highlights: marks(0, pointers),
        dataTitle: 'PARTITION BOUNDARIES',
        data: stateData([['low', low], ['mid', mid], ['high', high], ['classified', color]])
      }));
    }
    frames.push(makeFrame('The unclassified region is empty. The colors are ordered in place.', {
      lanes: [lane('colors', values)],
      dataTitle: 'SORTED COLORS',
      data: ['0s = ' + values.filter(function (value) { return value === 0; }).length, '1s = ' + values.filter(function (value) { return value === 1; }).length, '2s = ' + values.filter(function (value) { return value === 2; }).length],
      result: values,
      complete: true,
      status: 'ARRAY SORTED'
    }));
    return frames;
  }
  function buildTrap(input) {
    let left = 0;
    let right = input.height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let water = 0;
    const trapped = input.height.map(function () { return 0; });
    const frames = [makeFrame('Track the tallest boundary seen from each side. Process the side with the lower current bar.', {
      lanes: [lane('bar heights', input.height), lane('water at index', trapped)],
      dataTitle: 'BOUNDARY MAXIMA / WATER',
      data: stateData([['leftMax', leftMax], ['rightMax', rightMax], ['total', water]])
    })];
    while (left < right) {
      if (input.height[left] <= input.height[right]) {
        leftMax = Math.max(leftMax, input.height[left]);
        const added = leftMax - input.height[left];
        trapped[left] = added;
        water += added;
        frames.push(makeFrame('The left bar is no taller than the right boundary. Its water is known: leftMax ' + leftMax + ' − height ' + input.height[left] + ' = ' + added + '.', {
          lanes: [lane('bar heights', input.height), lane('water at index', trapped)],
          highlights: marks(0, [{ index: left, length: input.height.length, label: 'left', kind: 'current' }]),
          dataTitle: 'BOUNDARY MAXIMA / WATER',
          data: stateData([['leftMax', leftMax], ['rightMax', rightMax], ['added here', added], ['total', water]])
        }));
        left++;
      } else {
        rightMax = Math.max(rightMax, input.height[right]);
        const added = rightMax - input.height[right];
        trapped[right] = added;
        water += added;
        frames.push(makeFrame('The right bar is lower. Its water is known: rightMax ' + rightMax + ' − height ' + input.height[right] + ' = ' + added + '.', {
          lanes: [lane('bar heights', input.height), lane('water at index', trapped)],
          highlights: marks(0, [{ index: right, length: input.height.length, label: 'right', kind: 'current' }]),
          dataTitle: 'BOUNDARY MAXIMA / WATER',
          data: stateData([['leftMax', leftMax], ['rightMax', rightMax], ['added here', added], ['total', water]])
        }));
        right--;
      }
    }
    frames.push(makeFrame('All interior positions have been processed. The trapped water contributions sum to ' + water + '.', {
      lanes: [lane('bar heights', input.height), lane('water at index', trapped)],
      dataTitle: 'TOTAL TRAPPED WATER',
      data: ['water units = ' + water],
      result: water,
      complete: true,
      status: 'WATER COUNTED'
    }));
    return frames;
  }
  const generators = {
    125: buildPalindrome,
    283: buildMoveZeroes,
    167: buildTwoSumSorted,
    15: buildThreeSum,
    16: buildThreeSumClosest,
    11: buildMaxArea,
    75: buildSortColors,
    42: buildTrap
  };
  window.PROBLEM_TRACES = window.PROBLEM_TRACES || {};
  Object.keys(generators).forEach(function (id) {
    const problemId = Number(id);
    window.PROBLEM_TRACES[problemId] = {
      validate: function (input) { return validate(problemId, input); },
      build: function (input) {
        const error = validate(problemId, input);
        if (error) throw new Error(error);
        return generators[problemId](input);
      }
    };
  });
})();
