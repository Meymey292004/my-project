import { useState } from "react";



setLogs([newLog, ...logs]);
setExercise("");
setDuration("");
setCaloriesPerMin("");



const clearLogs = () => setLogs([]);


return (
<div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-100 p-6">
<div className="w-full max-w-5xl grid md:grid-cols-2 gap-6">


{/* LEFT PANEL */}
<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
<Card className="rounded-2xl shadow-xl">
<CardContent className="p-6 space-y-4">
<div className="flex items-center gap-2 text-xl font-semibold">
<Dumbbell className="w-5 h-5" />
Workout Details
</div>


<div className="space-y-2">
<label className="text-sm">Exercise Name</label>
<Input
placeholder="e.g., Running, Cycling"
value={exercise}
onChange={(e) => setExercise(e.target.value)}
/>
</div>


<div className="space-y-2">
<label className="text-sm">Duration (Minutes)</label>
<Input
type="number"
placeholder="Enter duration"
value={duration}
onChange={(e) => setDuration(e.target.value)}
/>
</div>


<div className="space-y-2">
<label className="text-sm">Calories Per Minute</label>
<Input
type="number"
placeholder="Enter calories per minute"
value={caloriesPerMin}
onChange={(e) => setCaloriesPerMin(e.target.value)}
/>
</div>


<div className="flex gap-3 pt-2">
<Button onClick={addLog} className="w-full rounded-xl">
Add Log
</Button>
<Button variant="outline" onClick={clearLogs} className="w-full rounded-xl">
Clear Log
</Button>
</div>
</CardContent>
</Card>
</motion.div>


{/* RIGHT PANEL */}
<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
<Card className="rounded-2xl shadow-xl bg-gradient-to-br from-orange-500 to-red-600 text-white">
<CardContent className="p-6 space-y-4">
<div className="flex items-center gap-2 text-xl font-semibold">
<Flame className="w-5 h-5" />
Workout Summary
</div>


<div className="bg-white/20 rounded-2xl p-4">
<p className="text-sm">Total Burn</p>
<p className="text-3xl font-bold">{totalBurn} cal</p>
</div>


<div className="space-y-3 max-h-64 overflow-y-auto">
{logs.map((log) => (
<div key={log.id} className="bg-white/20 rounded-xl p-3 text-sm">
<p className="font-semibold">{log.exercise}</p>
<p>{log.duration} min × {log.caloriesPerMin} cal</p>
<p className="font-bold">{log.total} cal</p>
</div>
))}
</div>
</CardContent>
</Card>
</motion.div>


</div>
</div>
);
