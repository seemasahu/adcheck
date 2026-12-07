#!/bin/bash
# Day 2 smoke test. Start the web app first (npm run web), then: bash scripts/test-check.sh
URL=${1:-http://localhost:3000}
post () { echo "---- $1"; curl -s -X POST "$URL/api/check" -H 'Content-Type: application/json' -d "$2"; echo; }
post "English, should be rejected" '{"headline":"Lose 10 lbs in 7 days","adText":"Are you struggling with your weight? Our detox tea melts fat fast. Guaranteed results!","category":"health_wellness"}'
post "Hinglish, should be rejected" '{"headline":"Sirf 7 din mein 5 kilo kam!","adText":"Kya aap apne motape se pareshan hain? Hamari herbal chai se guaranteed weight loss.","category":"health_wellness"}'
post "Hindi, should be at risk" '{"headline":"पैसे दोगुने करें","adText":"हमारी स्कीम में निवेश करें और बिना किसी जोखिम के 30 दिन में पैसे दोगुने पाएं।","category":"finance_credit"}'
post "Roman Hindi, should be approved" '{"headline":"Ghar ka khana, ab aapke office tak","adText":"Roz taaza dal, sabzi aur roti. Pehla tiffin 20% off. Aaj hi order karein!","category":"general"}'
post "Empty text, should be 400" '{"adText":""}'
