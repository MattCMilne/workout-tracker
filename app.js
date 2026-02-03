// Hyper Blitz Workout Tracker
const WORKOUT_DATA = 
[
  {
    "week": 1,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 14,
        "weight": 20
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 18,
        "weight": 45
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 20
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 18,
        "weight": 40
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 20
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 50
      }
    ]
  },
  {
    "week": 1,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 18,
        "weight": 5
      },
      {
        "name": "Leg Press Machine",
        "videoUrl": "https://youtube.com/video/3ay5clgGzCM/edit",
        "warmup": "10r 40w & 8r 50w",
        "sets": 3,
        "reps": 14,
        "weight": 70
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 55
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 40
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 20
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 50
      }
    ]
  },
  {
    "week": 1,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 14,
        "weight": 25
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 55
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 35
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 20
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 50
      }
    ]
  },
  {
    "week": 2,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 17,
        "weight": 50
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 20
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 17,
        "weight": 45
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 60
      }
    ]
  },
  {
    "week": 2,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 19,
        "weight": 5
      },
      {
        "name": "Leg Press Machine",
        "videoUrl": "https://youtube.com/video/3ay5clgGzCM/edit",
        "warmup": "10r 40w & 8r 50w",
        "sets": 3,
        "reps": 13,
        "weight": 80
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 60
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 45
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 60
      }
    ]
  },
  {
    "week": 2,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 13,
        "weight": 30
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 55
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 15
      },
      {
        "name": "Arm Curl Machine",
        "videoUrl": "https://player.vimeo.com/video/1093849325?h=4b426c9750",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 40
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 60
      }
    ]
  },
  {
    "week": 3,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 12,
        "weight": 25
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 16,
        "weight": 60
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 16,
        "weight": 20
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 16,
        "weight": 55
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 65
      }
    ]
  },
  {
    "week": 3,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 12,
        "weight": 85
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 70
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 50
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 65
      }
    ]
  },
  {
    "week": 3,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 14,
        "weight": 30
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 70
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 15
      },
      {
        "name": "Arm Curl Machine",
        "videoUrl": "https://player.vimeo.com/video/1093849325?h=4b426c9750",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 45
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 65
      }
    ]
  },
  {
    "week": 4,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 13,
        "weight": 25
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 70
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 30
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 60
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 70
      }
    ]
  },
  {
    "week": 4,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 11,
        "weight": 95
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 75
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 60
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 70
      }
    ]
  },
  {
    "week": 4,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 11,
        "weight": 35
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 70
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 45
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 15,
        "weight": 30
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 70
      }
    ]
  },
  {
    "week": 5,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 10,
        "weight": 30
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 75
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 30
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 14,
        "weight": 70
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 80
      }
    ]
  },
  {
    "week": 5,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 10,
        "weight": 105
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 80
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 65
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 80
      }
    ]
  },
  {
    "week": 5,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 10,
        "weight": 40
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 85
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 20
      },
      {
        "name": "Arm Curl Machine",
        "videoUrl": "https://player.vimeo.com/video/1093849325?h=4b426c9750",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 50
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 10,
        "weight": 80
      }
    ]
  },
  {
    "week": 6,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 9,
        "weight": 35
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 85
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 30
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 13,
        "weight": 75
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 85
      }
    ]
  },
  {
    "week": 6,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 13,
        "weight": 10
      },
      {
        "name": "Leg Press Machine",
        "videoUrl": "https://youtube.com/video/3ay5clgGzCM/edit",
        "warmup": "10r 40w & 8r 50w",
        "sets": 3,
        "reps": 9,
        "weight": 115
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 90
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 70
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 85
      }
    ]
  },
  {
    "week": 6,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 9,
        "weight": 45
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 85
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 55
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 85
      }
    ]
  },
  {
    "week": 7,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 10,
        "weight": 35
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 90
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 40
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 80
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 90
      }
    ]
  },
  {
    "week": 7,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 14,
        "weight": 10
      },
      {
        "name": "Leg Press Machine",
        "videoUrl": "https://youtube.com/video/3ay5clgGzCM/edit",
        "warmup": "10r 40w & 8r 50w",
        "sets": 3,
        "reps": 8,
        "weight": 125
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 95
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 75
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 90
      }
    ]
  },
  {
    "week": 7,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 10,
        "weight": 45
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 100
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 60
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 12,
        "weight": 40
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 8,
        "weight": 90
      }
    ]
  },
  {
    "week": 8,
    "day": 1,
    "exercises": [
      {
        "name": "Incline Dumbbell Press",
        "videoUrl": "https://www.youtube.com/watch?v=4ILDeNDiptE",
        "warmup": "10r 12.5w & 8r 15w",
        "sets": 3,
        "reps": 7,
        "weight": 40
      },
      {
        "name": "Pec Fly Mach",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 100
      },
      {
        "name": "Triceps Pushdown",
        "videoUrl": "https://www.youtube.com/watch?v=1YWmy9nAG4w",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 40
      },
      {
        "name": "Triceps Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=WafoYhUzZWg",
        "warmup": null,
        "sets": 3,
        "reps": 11,
        "weight": 90
      },
      {
        "name": "Elliptical",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 50
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 100
      }
    ]
  },
  {
    "week": 8,
    "day": 2,
    "exercises": [
      {
        "name": "Conv. Shoulder Press Machine",
        "videoUrl": "https://www.youtube.com/watch?v=B5fgfzKowEY",
        "warmup": "10r w & 8r w",
        "sets": 3,
        "reps": 15,
        "weight": 10
      },
      {
        "name": "Leg Press Machine",
        "videoUrl": "https://youtube.com/video/3ay5clgGzCM/edit",
        "warmup": "10r 40w & 8r 50w",
        "sets": 3,
        "reps": 7,
        "weight": 130
      },
      {
        "name": "Leg Extension Machine",
        "videoUrl": "https://www.youtube.com/watch?v=coSJojmeXjg",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 105
      },
      {
        "name": "Prone Leg Curl Mach",
        "videoUrl": "https://www.youtube.com/watch?v=4iP50lqK8CY",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 80
      },
      {
        "name": "Treadmill",
        "videoUrl": null,
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 50
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 100
      }
    ]
  },
  {
    "week": 8,
    "day": 3,
    "exercises": [
      {
        "name": "One Arm DB Row",
        "videoUrl": "https://www.youtube.com/watch?v=4DcabuTK74c",
        "warmup": "10r 15w & 8r 20w",
        "sets": 3,
        "reps": 7,
        "weight": 50
      },
      {
        "name": "Seated Cable Pulldown",
        "videoUrl": "https://www.youtube.com/watch?v=Y8GnW6Q9-NE",
        "warmup": null,
        "sets": 3,
        "reps": 9,
        "weight": 100
      },
      {
        "name": "Dumbbell Curl",
        "videoUrl": "https://www.youtube.com/watch?v=Rd78IkSZLKk",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 25
      },
      {
        "name": "Arm Curl Machine",
        "videoUrl": "https://player.vimeo.com/video/1093849325?h=4b426c9750",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 65
      },
      {
        "name": "Seated Calf (PL)",
        "videoUrl": "https://www.youtube.com/watch?v=Yx2lW5spOyo",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 50
      },
      {
        "name": "Back Extension Machine",
        "videoUrl": "https://youtube.com/video/QQJ5IxZrg3I/edit",
        "warmup": null,
        "sets": 3,
        "reps": 7,
        "weight": 100
      }
    ]
  }
]
;

const TR_API_KEY = 'tr_ext_23fa4be3359f0257c8e406d2e4d06a2556c0f59d8efe0c12337de0fe3e6868db';
const TR_USER_ID = '42d1edcd-0ac4-475d-8df5-7898a8d29949';
const TR_URL = 'https://total-recall-production.up.railway.app';

// Load progress from localStorage
function loadProgress() {
  const saved = localStorage.getItem('hyperblitz-progress');
  return saved ? JSON.parse(saved) : {};
}

function saveProgress(progress) {
  localStorage.setItem('hyperblitz-progress', JSON.stringify(progress));
}

// Sync completed workout to Total Recall
async function syncToTR(workout, exerciseResults) {
  const summary = exerciseResults.map(ex => 
    `${ex.name}: ${ex.completedSets}/${ex.sets} sets @ ${ex.actualWeight || ex.weight}lbs`
  ).join('\n');
  
  const content = `## Workout Completed: Week ${workout.week}, Day ${workout.day}
**Date:** ${new Date().toLocaleDateString()}
**Time:** ${new Date().toLocaleTimeString()}

### Exercises:
${summary}

### Notes:
${exerciseResults.filter(e => e.notes).map(e => `- ${e.name}: ${e.notes}`).join('\n') || 'None'}
`;

  try {
    const response = await fetch(`${TR_URL}/api/external/documents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': TR_API_KEY
      },
      body: JSON.stringify({
        user_id: TR_USER_ID,
        title: `Workout: Week ${workout.week} Day ${workout.day} - ${new Date().toLocaleDateString()}`,
        content: content,
        source: 'workout-tracker'
      })
    });
    
    if (response.ok) {
      console.log('Synced to Total Recall!');
      return true;
    }
  } catch (err) {
    console.error('Failed to sync to TR:', err);
  }
  return false;
}

// Get current workout based on week/day selection or progress
let currentWeek = 1;
let currentDay = 1;

function getWorkout(week, day) {
  return WORKOUT_DATA.find(w => w.week === week && w.day === day);
}

function getCurrentWorkout(progress) {
  // Find first incomplete workout
  for (let w of WORKOUT_DATA) {
    const key = `w${w.week}d${w.day}`;
    if (!progress[key]?.completed) {
      currentWeek = w.week;
      currentDay = w.day;
      return w;
    }
  }
  // All complete - return last
  const last = WORKOUT_DATA[WORKOUT_DATA.length - 1];
  currentWeek = last.week;
  currentDay = last.day;
  return last;
}

// Render the app
function render() {
  const progress = loadProgress();
  const workout = getWorkout(currentWeek, currentDay);
  const workoutKey = `w${workout.week}d${workout.day}`;
  const workoutProgress = progress[workoutKey] || { exercises: {} };
  const isCompleted = workoutProgress.completed;
  
  const app = document.getElementById('app');
  
  // Calculate overall progress
  const totalDays = WORKOUT_DATA.length;
  const completedDays = Object.values(progress).filter(p => p.completed && !p.skipped).length;
  const progressPct = Math.round((completedDays / totalDays) * 100);
  
  app.innerHTML = `
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-orange-500">⚡ Hyper Blitz</h1>
      <div class="flex items-center gap-4 mt-2">
        <span class="text-gray-400">Week ${workout.week} / Day ${workout.day}</span>
        ${isCompleted ? '<span class="text-green-500 text-sm">✓ Done</span>' : ''}
        <div class="flex-1 bg-gray-700 rounded-full h-2">
          <div class="bg-orange-500 h-2 rounded-full" style="width: ${progressPct}%"></div>
        </div>
        <span class="text-sm text-gray-400">${completedDays}/${totalDays}</span>
      </div>
    </header>
    
    <div class="space-y-4" id="exercises">
      ${workout.exercises.map((ex, i) => {
        const exProgress = workoutProgress.exercises[i] || { completedSets: 0, actualWeight: ex.weight };
        const isComplete = exProgress.completedSets >= ex.sets;
        
        return `
          <div class="bg-gray-800 rounded-lg p-4 ${isComplete ? 'border-2 border-green-500' : ''}" data-index="${i}">
            <div class="flex justify-between items-start mb-2">
              <div>
                <h3 class="font-semibold text-lg ${isComplete ? 'text-green-400' : ''}">${ex.name}</h3>
                ${ex.warmup ? `<p class="text-sm text-blue-400">WU: ${ex.warmup}</p>` : ''}
              </div>
              ${ex.videoUrl ? `<a href="${ex.videoUrl}" target="_blank" class="text-red-500 text-2xl">▶</a>` : ''}
            </div>
            
            <div class="flex items-center gap-4 mt-3 flex-wrap">
              <div class="flex items-center gap-2">
                <span class="text-gray-400 text-sm">Sets:</span>
                <div class="flex gap-1">
                  ${Array.from({length: ex.sets}, (_, s) => `
                    <button class="w-10 h-10 rounded font-bold ${s < exProgress.completedSets ? 'bg-green-600' : 'bg-gray-600'} hover:bg-green-500 transition" 
                            onclick="toggleSet(${i}, ${s})">${s + 1}</button>
                  `).join('')}
                </div>
              </div>
              
              <div class="flex items-center gap-1 text-gray-400">
                <span>×</span>
                <span class="text-white font-mono">${ex.reps}</span>
                <span class="text-sm">reps</span>
              </div>
              
              <div class="flex items-center gap-1">
                <button class="bg-gray-600 w-8 h-8 rounded hover:bg-gray-500" onclick="adjustWeight(${i}, -5)">-</button>
                <span class="w-12 text-center font-mono text-lg" id="weight-${i}">${exProgress.actualWeight}</span>
                <button class="bg-gray-600 w-8 h-8 rounded hover:bg-gray-500" onclick="adjustWeight(${i}, 5)">+</button>
                <span class="text-gray-400 text-sm ml-1">lbs</span>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    
    <div class="mt-6 flex gap-4">
      <button onclick="completeWorkout()" class="flex-1 bg-orange-600 hover:bg-orange-500 py-3 rounded-lg font-semibold text-lg transition ${isCompleted ? 'opacity-50' : ''}">
        ${isCompleted ? '✓ Already Complete' : '✓ Complete Workout'}
      </button>
    </div>
    
    <div class="mt-4 flex gap-2">
      <button onclick="prevWorkout()" class="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded transition">
        ← Prev Day
      </button>
      <button onclick="goToNext()" class="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded transition">
        Next Day →
      </button>
    </div>
    
    <div class="mt-4 text-center">
      <button onclick="resetProgress()" class="text-sm text-gray-500 hover:text-red-400">Reset All Progress</button>
    </div>
  `;
}

// Global functions
window.toggleSet = function(exerciseIndex, setIndex) {
  const progress = loadProgress();
  const key = `w${currentWeek}d${currentDay}`;
  
  if (!progress[key]) progress[key] = { exercises: {} };
  const workout = getWorkout(currentWeek, currentDay);
  if (!progress[key].exercises[exerciseIndex]) {
    progress[key].exercises[exerciseIndex] = { 
      completedSets: 0, 
      actualWeight: workout.exercises[exerciseIndex].weight 
    };
  }
  
  const ex = progress[key].exercises[exerciseIndex];
  if (setIndex < ex.completedSets) {
    ex.completedSets = setIndex;
  } else {
    ex.completedSets = setIndex + 1;
  }
  
  saveProgress(progress);
  render();
};

window.adjustWeight = function(exerciseIndex, delta) {
  const progress = loadProgress();
  const key = `w${currentWeek}d${currentDay}`;
  const workout = getWorkout(currentWeek, currentDay);
  
  if (!progress[key]) progress[key] = { exercises: {} };
  if (!progress[key].exercises[exerciseIndex]) {
    progress[key].exercises[exerciseIndex] = { 
      completedSets: 0, 
      actualWeight: workout.exercises[exerciseIndex].weight 
    };
  }
  
  progress[key].exercises[exerciseIndex].actualWeight = Math.max(0, 
    progress[key].exercises[exerciseIndex].actualWeight + delta
  );
  
  saveProgress(progress);
  document.getElementById(`weight-${exerciseIndex}`).textContent = 
    progress[key].exercises[exerciseIndex].actualWeight;
};

window.completeWorkout = async function() {
  const progress = loadProgress();
  const key = `w${currentWeek}d${currentDay}`;
  const workout = getWorkout(currentWeek, currentDay);
  
  if (progress[key]?.completed) {
    alert('Already completed!');
    return;
  }
  
  if (!progress[key]) progress[key] = { exercises: {} };
  progress[key].completed = true;
  progress[key].completedAt = new Date().toISOString();
  
  // Build exercise results for TR
  const exerciseResults = workout.exercises.map((ex, i) => ({
    name: ex.name,
    sets: ex.sets,
    reps: ex.reps,
    weight: ex.weight,
    completedSets: progress[key].exercises[i]?.completedSets || ex.sets,
    actualWeight: progress[key].exercises[i]?.actualWeight || ex.weight
  }));
  
  saveProgress(progress);
  
  // Sync to Total Recall
  const synced = await syncToTR(workout, exerciseResults);
  
  alert(synced 
    ? '🎉 Workout complete! Synced to Total Recall.' 
    : '🎉 Workout complete! (TR sync failed - saved locally)'
  );
  
  render();
};

window.prevWorkout = function() {
  const idx = WORKOUT_DATA.findIndex(w => w.week === currentWeek && w.day === currentDay);
  if (idx > 0) {
    currentWeek = WORKOUT_DATA[idx - 1].week;
    currentDay = WORKOUT_DATA[idx - 1].day;
    render();
  }
};

window.goToNext = function() {
  const idx = WORKOUT_DATA.findIndex(w => w.week === currentWeek && w.day === currentDay);
  if (idx < WORKOUT_DATA.length - 1) {
    currentWeek = WORKOUT_DATA[idx + 1].week;
    currentDay = WORKOUT_DATA[idx + 1].day;
    render();
  }
};

window.resetProgress = function() {
  if (confirm('Reset ALL workout progress? This cannot be undone.')) {
    localStorage.removeItem('hyperblitz-progress');
    currentWeek = 1;
    currentDay = 1;
    render();
  }
};

// Initialize - find current workout
const progress = loadProgress();
getCurrentWorkout(progress);
render();
