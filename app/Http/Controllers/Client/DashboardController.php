<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Bug;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();

        $data = Cache::remember('client_dashboard_v2_' . $user->id, 300, function () use ($user) {
            $projectIds = Project::where('client_id', $user->id)->pluck('id');

            $bugs = Bug::with(['project:id,name', 'reporter', 'assignee', 'attachments'])
                ->whereIn('project_id', $projectIds)
                ->latest()
                ->get();

            $bugStatusStats = [
                'open' => $bugs->where('status', 'open')->count(),
                'in_progress' => $bugs->where('status', 'in_progress')->count(),
                'resolved' => $bugs->where('status', 'resolved')->count(),
                'closed' => $bugs->where('status', 'closed')->count(),
            ];

            $stats = [
                'bugReported' => $bugs->count(),
                'bugFixed' => $bugStatusStats['resolved'] + $bugStatusStats['closed'],
                'activeProjects' => $projectIds->count(),
            ];

            // Trends: Bugs created in the last 7 days for client's projects
            $sevenDaysAgo = Carbon::now()->subDays(7)->startOfDay();
            $trendsByDate = $bugs
                ->filter(fn($bug) => $bug->created_at && $bug->created_at->gte($sevenDaysAgo))
                ->groupBy(fn($bug) => $bug->created_at->format('Y-m-d'))
                ->map->count();

            $bugTrends = [
                'labels' => [],
                'data' => []
            ];

            for ($i = 6; $i >= 0; $i--) {
                $date = Carbon::now()->subDays($i)->format('Y-m-d');
                $bugTrends['labels'][] = Carbon::now()->subDays($i)->format('d M');
                $bugTrends['data'][] = $trendsByDate->get($date, 0);
            }

            $recentBugs = $bugs
                ->map(fn($bug) => [
                    'id' => $bug->id,
                    'title' => $bug->title,
                    'project' => $bug->project?->name ?? 'Project tidak tersedia',
                    'status' => $bug->status,
                    'full_bug' => $bug,
                ])
                ->values();

            $devLogs = $bugs
                ->sortByDesc('updated_at')
                ->map(fn($bug) => [
                    'id' => $bug->id,
                    'title' => "Bug '{$bug->title}' diperbarui",
                    'description' => 'Status diubah menjadi ' . ucwords(str_replace('_', ' ', $bug->status)) . ' pada ' . $bug->updated_at->format('d M Y'),
                    'icon' => '🔄',
                ])
                ->values();

            return compact('stats', 'recentBugs', 'devLogs', 'bugStatusStats', 'bugTrends');
        });

        return Inertia::render('client/dashboard', $data);
    }
}
