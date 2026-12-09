<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Bug;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = Cache::remember('admin_dashboard_stats_v2', 600, function () {
            $userCount = User::count();
            $bugCount = Bug::count();
            $projectCount = Project::count();

            $statusCounts = Bug::select('status', DB::raw('count(*) as total'))
                ->groupBy('status')
                ->pluck('total', 'status');

            $bugStatusStats = [
                'open' => (int) ($statusCounts['open'] ?? 0),
                'in_progress' => (int) ($statusCounts['in_progress'] ?? 0),
                'resolved' => (int) ($statusCounts['resolved'] ?? 0),
                'closed' => (int) ($statusCounts['closed'] ?? 0),
            ];

            $priorityCounts = Bug::select('priority', DB::raw('count(*) as total'))
                ->groupBy('priority')
                ->pluck('total', 'priority');

            $bugPriorityStats = [
                'low' => (int) ($priorityCounts['low'] ?? 0),
                'medium' => (int) ($priorityCounts['medium'] ?? 0),
                'high' => (int) ($priorityCounts['high'] ?? 0),
                'critical' => (int) ($priorityCounts['critical'] ?? 0),
            ];

            // Trends: Bugs created in the last 7 days
            $trends = Bug::select(DB::raw('DATE(created_at) as date'), DB::raw('count(*) as count'))
                ->where('created_at', '>=', Carbon::now()->subDays(7))
                ->groupBy('date')
                ->orderBy('date')
                ->get();

            $bugTrends = [
                'labels' => [],
                'data' => []
            ];

            // Fill in missing dates
            for ($i = 6; $i >= 0; $i--) {
                $date = Carbon::now()->subDays($i)->format('Y-m-d');
                $bugTrends['labels'][] = Carbon::now()->subDays($i)->format('d M');
                $record = $trends->firstWhere('date', $date);
                $bugTrends['data'][] = $record ? $record->count : 0;
            }

            return compact('userCount', 'bugCount', 'projectCount', 'bugStatusStats', 'bugPriorityStats', 'bugTrends');
        });

        return Inertia::render('admin/dashboard', $stats);
    }
}
