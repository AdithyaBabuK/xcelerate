/**
 * JSDoc definitions for data structures used across Xcelerate application.
 */

/**
 * @typedef {Object} Candidate
 * @property {string} id
 * @property {number} rank
 * @property {string} name
 * @property {string} avatar
 * @property {string} role
 * @property {number} score
 * @property {'gold' | 'silver' | 'bronze' | 'standard'} badgeType
 * @property {number} coursesCompleted
 * @property {number} streakDays
 * @property {string} recentAchievement
 */

/**
 * @typedef {Object} Milestone
 * @property {string} id
 * @property {string} stat
 * @property {string} title
 * @property {string} description
 * @property {string} highlightColor
 */

/**
 * @typedef {Object} TutorCard
 * @property {string} id
 * @property {string} name
 * @property {string} avatar
 * @property {string} roleTag
 * @property {string} description
 * @property {number} rating
 * @property {string} studentsCount
 * @property {string} department
 */

/**
 * @typedef {Object} Course
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {string} level
 * @property {number} rating
 * @property {string} enrolled
 * @property {string} duration
 */

export {};
