class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s) {
        const isPal = (l, r) => {
            while (l < r) {
                if (s[l] !== s[r]) return false;
                l++;
                r--;
            }
            return true;
        };

        let l = 0, r = s.length - 1;
        while (l < r) {
            if (s[l] !== s[r]) {
                // skip left char OR skip right char
                return isPal(l + 1, r) || isPal(l, r - 1);
            }
            l++;
            r--;
        }
        return true;
    }
}
