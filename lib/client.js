window.__ModuleLoader__.load({
	id: "@guowenzhang/dsh-service-manager",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/remote.ts
		const REMOTE_NAMESPACE = "serviceManager";
		const passthrough = { parse: (value) => value };
		function codec(typeSymbol) {
			return {
				mode: "strict",
				typeSymbol,
				schema: passthrough,
				create: () => passthrough
			};
		}
		function descriptor(method) {
			const owner = `@guowenzhang/dsh-service-manager#${REMOTE_NAMESPACE}/${method}`;
			return {
				id: owner,
				service: REMOTE_NAMESPACE,
				namespace: REMOTE_NAMESPACE,
				method,
				invocation: { kind: "direct" },
				parameters: [{
					name: "request",
					wire: "request",
					source: "json",
					codec: codec(`${owner}:request`)
				}],
				result: codec(`${owner}:result`)
			};
		}
		const TYPERT_REMOTE = {
			package: "@guowenzhang/dsh-service-manager",
			descriptors: [
				"listServices",
				"listCandidates",
				"registerService",
				"stopServices",
				"removeServices"
			].map(descriptor)
		};
		//#endregion
		//#region src/client/locales.ts
		const NS = "settings.serviceManager";
		const zh = {
			nav: "服务管理",
			title: "服务管理",
			hint: "按工作区和会话查看服务；默认只显示运行中的服务。",
			workspace: "工作区",
			session: "会话",
			services: "服务",
			unassignedWorkspace: "未关联工作区",
			unassignedSession: "未关联会话",
			process: "进程",
			container: "容器",
			job: "后台任务",
			running: "运行中",
			stopped: "已退出",
			changed: "PID 已被复用",
			unknown: "状态未知",
			ended: "已结束",
			showEnded: "显示已结束",
			openSession: "打开会话",
			openSessionFailed: "无法打开该会话",
			refresh: "刷新",
			refreshing: "查询中…",
			loadFailed: "查询失败，请重试。",
			empty: "没有正在运行的服务",
			emptyHint: "后台任务和自动发现的服务会在这里显示。",
			forceStopHint: "确认强制停止此服务？未保存的数据可能丢失。",
			forceStop: "强制停止",
			stopAll: "全部关闭",
			stopAllHint: "确认关闭全部 {count} 个正在运行的服务？未保存的数据可能丢失。",
			stopTargetsTitle: "将停止的服务",
			stopTargetsTotal: "共 {count} 个服务，分布在 {workspaces} 个工作区",
			stopTargetsForceHint: "确认后会强制停止这些服务（SIGKILL / docker kill）。只有登记为进程树的服务会连同子进程结束；进程身份无法校验时可能拒绝停止。未保存的数据可能丢失。",
			stopAllFailed: "有 {count} 个服务未能关闭",
			legacy: "遗留",
			legacyTitle: "这些服务在本次启动 Harness 之前就已经在运行，可能是上一次没有关掉的进程。",
			stopLegacy: "清理遗留",
			stopLegacyHint: "确认停止全部 {count} 个遗留服务（本轮启动 Harness 之前就已在运行）？未保存的数据可能丢失。",
			stopLegacyFailed: "有 {count} 个遗留服务未能停止",
			removeRecord: "移除记录",
			removeRecordHint: "只从列表中移除这条记录，不会停止对应资源。",
			removeRecordFailed: "有 {count} 条记录未能移除",
			removeRecordEmpty: "当前没有已结束的记录",
			adopt: "扫描可认领",
			adoptTitle: "本机监听中的服务",
			adoptHint: "这些进程正在监听端口，但不在跟踪范围内。认领后可按进程身份跟踪并手动停止；认领不会修改这些进程。",
			adoptEmpty: "没有可认领的服务",
			adoptScanned: "扫描中…",
			adoptOne: "认领",
			adoptFailed: "有 {count} 个服务未能认领",
			cancel: "取消",
			close: "关闭",
			busy: "停止中…",
			error: "操作未完成",
			discoveryWarning: "部分资源未能自动发现",
			retry: "重试",
			staleHint: "下面是上次成功读取的结果。",
			dialogRetryHint: "未执行成功，可以重试。",
			stoppedOne: "服务已停止",
			stoppedAll: "已关闭全部正在运行的服务",
			stoppedLegacy: "已停止遗留服务",
			removedOne: "记录已移除",
			claimedOne: "已开始跟踪 {name}",
			removing: "移除中…",
			claiming: "跟踪中…",
			emptyAction: "扫描本机监听中的服务",
			trackedFor: "已跟踪 {time}",
			timeNow: "刚刚",
			timeMinutes: "{count} 分钟",
			timeHours: "{count} 小时",
			timeDays: "{count} 天",
			timeMonths: "{count} 个月",
			timeYears: "{count} 年"
		};
		const en = {
			nav: "Services",
			title: "Services",
			hint: "Services by workspace and session; running services only by default.",
			workspace: "Workspaces",
			session: "Session",
			services: "Services",
			unassignedWorkspace: "No workspace",
			unassignedSession: "No session",
			process: "Process",
			container: "Container",
			job: "Background task",
			running: "Running",
			stopped: "Exited",
			changed: "PID reused",
			unknown: "Status unknown",
			ended: "Ended",
			showEnded: "Show ended",
			openSession: "Open session",
			openSessionFailed: "Could not open the session",
			refresh: "Refresh",
			refreshing: "Checking…",
			loadFailed: "Could not load services. Please retry.",
			empty: "No running services",
			emptyHint: "Background tasks and automatically discovered services appear here.",
			forceStopHint: "Force stop this service? Unsaved data may be lost.",
			forceStop: "Force stop",
			stopAll: "Stop all",
			stopAllHint: "Stop all {count} running services? Unsaved data may be lost.",
			stopTargetsTitle: "Services to stop",
			stopTargetsTotal: "{count} services across {workspaces} workspaces",
			stopTargetsForceHint: "Confirming force-stops these services (SIGKILL / docker kill). Only records registered as a process tree stop their child processes; a stop may be refused when process identities cannot be verified. Unsaved data may be lost.",
			stopAllFailed: "{count} services could not be stopped",
			legacy: "Leftover",
			legacyTitle: "These services were already running before this Harness run started; they may be leftovers from a previous one.",
			stopLegacy: "Stop leftovers",
			stopLegacyHint: "Stop all {count} leftover services (they were already running before this Harness run)? Unsaved data may be lost.",
			stopLegacyFailed: "{count} leftover services could not be stopped",
			removeRecord: "Remove record",
			removeRecordHint: "Removes this record from the list only; the resource itself is not stopped.",
			removeRecordFailed: "{count} records could not be removed",
			removeRecordEmpty: "No ended records right now",
			adopt: "Scan listening",
			adoptTitle: "Listening services on this machine",
			adoptHint: "These processes listen on a port but are not tracked. Tracking one follows its process identity and lets you stop it manually; tracking never changes the process.",
			adoptEmpty: "No listening services to track",
			adoptScanned: "Scanning…",
			adoptOne: "Track",
			adoptFailed: "{count} services could not be tracked",
			cancel: "Cancel",
			close: "Close",
			busy: "Stopping…",
			error: "Action incomplete",
			discoveryWarning: "Some resources could not be discovered",
			retry: "Retry",
			staleHint: "The list below is the last successful read.",
			dialogRetryHint: "Nothing was applied; you can retry.",
			stoppedOne: "Service stopped",
			stoppedAll: "All running services stopped",
			stoppedLegacy: "Leftovers stopped",
			removedOne: "Record removed",
			claimedOne: "Now tracking {name}",
			removing: "Removing…",
			claiming: "Tracking…",
			emptyAction: "Scan listening services",
			trackedFor: "tracked {time}",
			timeNow: "now",
			timeMinutes: "{count}min",
			timeHours: "{count}h",
			timeDays: "{count}d",
			timeMonths: "{count}mo",
			timeYears: "{count}y"
		};
		//#endregion
		//#region src/client/service-tree.ts
		function projectPath(project) {
			const windows = /^(?:[a-z]:[\\/]|(?:\\\\|\/\/)[^\\/]+[\\/][^\\/]+)/i.test(project);
			if (!windows && !project.startsWith("/")) return;
			const normalized = (windows ? project.replace(/\\/g, "/") : project).replace(/\/+$/, "") || "/";
			return {
				key: `${windows ? "windows" : "posix"}:${windows ? normalized.toLowerCase() : normalized}`,
				project,
				name: normalized.split("/").pop() || "",
				windows
			};
		}
		const sessionIdentity = /^session-[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
		const bareSessionIdentity = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
		/**
		* The Harness session a record belongs to, when the record names one. Current
		* sessions carry the `session-` prefix; sessions stored before it are bare
		* UUIDs. A user-written label is never a navigation target.
		*/
		function sessionTargetId(session) {
			return sessionIdentity.test(session) || bareSessionIdentity.test(session) ? session : void 0;
		}
		/** Group services without merging sessions across workspaces. */
		function groupServices(services, options = {}) {
			const running = services.filter((service) => service.status === "running");
			const visible = options.includeEnded ? services : running;
			const pathsBySession = /* @__PURE__ */ new Map();
			for (const { record } of running) {
				const path = projectPath(record.project);
				if (!path || !sessionIdentity.test(record.session)) continue;
				let paths = pathsBySession.get(record.session);
				if (!paths) pathsBySession.set(record.session, paths = /* @__PURE__ */ new Map());
				if (!paths.has(path.key)) paths.set(path.key, path);
			}
			const workspaces = /* @__PURE__ */ new Map();
			const sessions = /* @__PURE__ */ new Map();
			for (const service of visible) {
				const { project, session } = service.record;
				let path = projectPath(project);
				if (!path && project && !/[\\/]/.test(project)) {
					const candidates = [...pathsBySession.get(session)?.values() ?? []].filter((candidate) => candidate.windows ? candidate.name.toLowerCase() === project.toLowerCase() : candidate.name === project);
					if (candidates.length === 1) path = candidates[0];
				}
				const key = path?.key ?? `label:${project}`;
				let workspace = workspaces.get(key);
				if (!workspace) {
					workspace = {
						project: path?.project ?? project,
						sessions: [],
						count: 0,
						ended: 0
					};
					workspaces.set(key, workspace);
					sessions.set(workspace, /* @__PURE__ */ new Map());
				}
				const account = sessions.get(workspace);
				let group = account.get(session);
				if (!group) {
					group = {
						session,
						services: [],
						running: 0,
						ended: 0
					};
					account.set(session, group);
					workspace.sessions.push(group);
				}
				group.services.push(service);
				if (service.status === "running") {
					group.running++;
					workspace.count++;
				} else {
					group.ended++;
					workspace.ended++;
				}
			}
			for (const workspace of workspaces.values()) for (const group of workspace.sessions) group.services.sort((left, right) => Number(right.status === "running") - Number(left.status === "running"));
			return [...workspaces.values()];
		}
		/** Show the directory name; the full registered path remains in the tooltip. */
		function projectLabel(project, fallback) {
			return project.replace(/[\\/]+$/, "").split(/[\\/]/).pop() || project || fallback;
		}
		/**
		* The confirmation list of a batch stop: only running services, grouped by
		* workspace. Ended, unknown and reused records are never part of the request,
		* so they must not appear here either.
		*/
		function stopTargetGroups(services, fallback) {
			return groupServices(services).map((group) => ({
				project: group.project,
				label: projectLabel(group.project, fallback),
				services: group.sessions.flatMap((session) => session.services)
			}));
		}
		const isIdentity = (value) => sessionIdentity.test(value) || bareSessionIdentity.test(value);
		/**
		* Prefer the name the Session list shows in the sidebar, then preserve explicit
		* session labels, then shorten opaque identities. A name that is only the
		* identity again is no improvement over the shortened form.
		*/
		function sessionLabel(session, title, label, fallback) {
			const name = title?.trim();
			if (name && !isIdentity(name)) return name;
			if (!session) return fallback;
			if (sessionIdentity.test(session)) return `${label} · ${session.slice(8, 16)}`;
			if (bareSessionIdentity.test(session)) return `${label} · ${session.slice(0, 8)}`;
			return session;
		}
		//#endregion
		//#region \0dsh-css:C:\02-codespace\DeepSeek\dsh-service-manager\src\client\ServiceSection.module.css.mjs
		const css = ".FNMfTa_section{width:100%;max-width:760px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);flex-direction:column;gap:14px;display:flex;container:FNMfTa_service-manager/inline-size}.FNMfTa_header{flex-wrap:wrap;align-items:flex-start;gap:12px;display:flex}.FNMfTa_heading{flex:250px;min-width:min(250px,100%)}.FNMfTa_controls{flex-wrap:wrap;flex:0 auto;justify-content:flex-end;align-items:center;gap:8px;min-width:0;margin-left:auto;display:flex}.FNMfTa_toggle{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);cursor:pointer;user-select:none;align-items:center;gap:6px;display:inline-flex}.FNMfTa_toggle input{accent-color:var(--dsw-alias-state-business-primary);cursor:pointer;margin:0}.FNMfTa_header h2{font:var(--dsw-font-s-strong-14);flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 6px;display:flex}.FNMfTa_hint{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);margin:0}.FNMfTa_error{color:var(--dsw-alias-state-error-primary);font:var(--dsw-font-xxs-12);white-space:pre-wrap;overflow-wrap:anywhere;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0;display:flex}.FNMfTa_busy{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);align-items:center;gap:6px;display:inline-flex}.FNMfTa_busy:before{corner-shape:round;background:var(--dsw-alias-state-business-primary);content:\"\";border-radius:50%;width:6px;height:6px}.FNMfTa_workspaces,.FNMfTa_sessions,.FNMfTa_services{margin:0;padding:0;list-style:none}.FNMfTa_workspaces{flex-direction:column;gap:16px;display:flex}.FNMfTa_workspace{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);overflow:hidden}.FNMfTa_workspace>summary{background:var(--dsw-alias-bg-layer-1);padding:12px 14px;font-weight:600}.FNMfTa_workspace summary,.FNMfTa_session summary{cursor:pointer;align-items:center;gap:8px;list-style:none;display:flex}.FNMfTa_workspace summary::-webkit-details-marker,.FNMfTa_session summary::-webkit-details-marker{display:none}.FNMfTa_workspace summary:before,.FNMfTa_session summary:before{content:\"\";border-right:1.5px solid var(--dsw-alias-label-tertiary);border-bottom:1.5px solid var(--dsw-alias-label-tertiary);flex-shrink:0;width:5px;height:5px;transform:rotate(-45deg)}.FNMfTa_workspace[open]>summary:before,.FNMfTa_session[open]>summary:before{transform:rotate(45deg)}.FNMfTa_groupLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.FNMfTa_count{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);font-variant-numeric:tabular-nums;align-items:center;gap:4px;margin-left:auto;display:inline-flex}.FNMfTa_countEnded{color:var(--dsw-alias-label-tertiary);opacity:.8}.FNMfTa_jump{border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-state-business-primary);font:var(--dsw-font-xxs-12);cursor:pointer;background:0 0;border:0;flex-shrink:0;padding:2px 4px}.FNMfTa_jump:hover{text-underline-offset:2px;text-decoration:underline}.FNMfTa_sessions{padding:4px 14px 10px 24px}.FNMfTa_session>summary{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);padding:10px 0}.FNMfTa_services{border-left:.5px solid var(--dsw-alias-border-l2);margin-left:2px;padding-left:16px}.FNMfTa_service{flex-wrap:wrap;align-items:center;gap:8px 10px;padding:10px 0;display:flex}.FNMfTa_service+.FNMfTa_service{border-top:.5px solid var(--dsw-alias-border-l2)}.FNMfTa_status{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);flex-shrink:0}.FNMfTa_service[data-status=stopped] .FNMfTa_info strong,.FNMfTa_service[data-status=changed] .FNMfTa_info strong,.FNMfTa_service[data-status=unknown] .FNMfTa_info strong{color:var(--dsw-alias-label-secondary);font-weight:400}.FNMfTa_info{flex-direction:column;flex:200px;gap:3px;min-width:0;display:flex}.FNMfTa_info strong{text-overflow:ellipsis;white-space:nowrap;font-weight:500;overflow:hidden}.FNMfTa_metaLine{align-items:center;gap:6px;min-width:0;display:flex}.FNMfTa_meta{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);flex:0 auto;overflow:hidden}.FNMfTa_when{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);font-variant-numeric:tabular-nums;flex-shrink:0}.FNMfTa_url{color:var(--dsw-alias-state-business-primary);text-underline-offset:2px;text-decoration:underline}.FNMfTa_url:hover{text-decoration-thickness:2px}.FNMfTa_service>button{flex-shrink:0}.FNMfTa_legacy,.FNMfTa_legacyTotal{border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-state-warn-label);font:var(--dsw-font-xxs-12);white-space:nowrap;flex-shrink:0;padding:1px 6px}.FNMfTa_legacyTotal{font-weight:500}.FNMfTa_empty{text-align:center;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-13);flex-direction:column;align-items:center;gap:6px;padding:64px 16px;display:flex}.FNMfTa_empty strong{font-weight:500}.FNMfTa_empty p{max-width:46ch;color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);margin:0}.FNMfTa_emptyAction{margin-top:10px}.FNMfTa_actions{justify-content:flex-end;gap:8px;display:flex}.FNMfTa_target{color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);overflow-wrap:anywhere;margin:0 0 16px;font-weight:600}.FNMfTa_batchTotal{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);margin:0 0 6px}.FNMfTa_forceHint{border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-state-warn-label);font:var(--dsw-font-xxs-12);overflow-wrap:anywhere;margin:0 0 12px;padding:8px 10px}.FNMfTa_stopGroups{flex-direction:column;gap:12px;max-height:240px;margin:0;padding:0;list-style:none;display:flex;overflow:auto}.FNMfTa_stopGroup{border-left:2px solid var(--dsw-alias-border-l2);padding-left:10px}.FNMfTa_stopWorkspace{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);align-items:center;gap:8px;margin:0 0 4px;font-weight:600;display:flex}.FNMfTa_stopServices{flex-direction:column;gap:4px;margin:0;padding:0;list-style:none;display:flex}.FNMfTa_stopService{justify-content:space-between;align-items:baseline;gap:12px;min-width:0;display:flex}.FNMfTa_stopName{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-primary);font-weight:500;overflow:hidden}.FNMfTa_stopStatus{color:var(--dsw-alias-label-tertiary);font:var(--dsw-font-xxs-12);flex-shrink:0}.FNMfTa_candidates{flex-direction:column;gap:10px;max-height:240px;margin:0;padding:0;list-style:none;display:flex;overflow:auto}.FNMfTa_candidate{flex-wrap:wrap;align-items:center;gap:8px 10px;display:flex}.FNMfTa_candidate .FNMfTa_info{flex:160px}.FNMfTa_workspace summary:focus-visible,.FNMfTa_session summary:focus-visible,.FNMfTa_url:focus-visible,.FNMfTa_jump:focus-visible,.FNMfTa_toggle input:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;border-radius:var(--dsw-radius-xs)}@container FNMfTa_service-manager (width<=430px){.FNMfTa_sessions{padding-left:16px;padding-right:10px}.FNMfTa_services{padding-left:10px}.FNMfTa_service{gap:7px}}@media (pointer:coarse){.FNMfTa_toggle,.FNMfTa_service,.FNMfTa_candidate,.FNMfTa_controls button,.FNMfTa_service>button,.FNMfTa_candidate button,.FNMfTa_emptyAction button,.FNMfTa_actions button,.FNMfTa_jump{min-height:44px}}";
		const tagId = "@guowenzhang/dsh-service-manager/ServiceSection.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ServiceSection_module_css_default = {
			"actions": "FNMfTa_actions",
			"batchTotal": "FNMfTa_batchTotal",
			"busy": "FNMfTa_busy",
			"candidate": "FNMfTa_candidate",
			"candidates": "FNMfTa_candidates",
			"controls": "FNMfTa_controls",
			"count": "FNMfTa_count",
			"countEnded": "FNMfTa_countEnded",
			"empty": "FNMfTa_empty",
			"emptyAction": "FNMfTa_emptyAction",
			"error": "FNMfTa_error",
			"forceHint": "FNMfTa_forceHint",
			"groupLabel": "FNMfTa_groupLabel",
			"header": "FNMfTa_header",
			"heading": "FNMfTa_heading",
			"hint": "FNMfTa_hint",
			"info": "FNMfTa_info",
			"jump": "FNMfTa_jump",
			"legacy": "FNMfTa_legacy",
			"legacyTotal": "FNMfTa_legacyTotal",
			"meta": "FNMfTa_meta",
			"metaLine": "FNMfTa_metaLine",
			"section": "FNMfTa_section",
			"service": "FNMfTa_service",
			"service-manager": "FNMfTa_service-manager",
			"services": "FNMfTa_services",
			"session": "FNMfTa_session",
			"sessions": "FNMfTa_sessions",
			"status": "FNMfTa_status",
			"stopGroup": "FNMfTa_stopGroup",
			"stopGroups": "FNMfTa_stopGroups",
			"stopName": "FNMfTa_stopName",
			"stopService": "FNMfTa_stopService",
			"stopServices": "FNMfTa_stopServices",
			"stopStatus": "FNMfTa_stopStatus",
			"stopWorkspace": "FNMfTa_stopWorkspace",
			"target": "FNMfTa_target",
			"toggle": "FNMfTa_toggle",
			"url": "FNMfTa_url",
			"when": "FNMfTa_when",
			"workspace": "FNMfTa_workspace",
			"workspaces": "FNMfTa_workspaces"
		};
		//#endregion
		//#region src/client/ServiceSection.tsx
		const message = (error) => error instanceof Error ? error.message : String(error);
		const noTitles$1 = /* @__PURE__ */ new Map();
		const noSubscription$1 = () => {};
		/** The locale key naming each relative-time bucket the host returns. */
		const TIME_KEYS = {
			now: "timeNow",
			minutes: "timeMinutes",
			hours: "timeHours",
			days: "timeDays",
			months: "timeMonths",
			years: "timeYears"
		};
		/** The host dot vocabulary for this plugin's statuses; the text beside it names the state. */
		const STATUS_DOT = {
			running: "done",
			stopped: "idle",
			changed: "warning",
			unknown: "idle"
		};
		/** Name the first failures; a batch can report more than a notice can read. */
		function describeFailures(failures, names) {
			const shown = failures.slice(0, 3).map((row) => `${names.get(row.id) ?? row.id}: ${row.message}`);
			return failures.length > shown.length ? `${shown.join("; ")} …` : shown.join("; ");
		}
		/** The batch-stop confirmation body: the running targets, grouped by workspace. */
		function StopTargets({ groups, total, forceHint, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: ServiceSection_module_css_default.batchTotal,
					children: total
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: ServiceSection_module_css_default.forceHint,
					children: forceHint
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
					className: ServiceSection_module_css_default.stopGroups,
					"aria-label": t("stopTargetsTitle"),
					children: groups.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
						className: ServiceSection_module_css_default.stopGroup,
						"data-stop-workspace": group.project,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: ServiceSection_module_css_default.stopWorkspace,
							title: group.project,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ServiceSection_module_css_default.groupLabel,
								children: group.label
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ServiceSection_module_css_default.count,
								children: group.services.length
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: ServiceSection_module_css_default.stopServices,
							"aria-label": group.label,
							children: group.services.map((service) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
								className: ServiceSection_module_css_default.stopService,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: ServiceSection_module_css_default.stopName,
									title: service.record.name,
									children: service.record.name
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ServiceSection_module_css_default.stopStatus,
									children: t(service.status)
								})]
							}, service.record.id))
						})]
					}, group.project))
				})
			] });
		}
		function ServiceSection({ list, stop, remove, candidates, claim, openSession, sessionTitles, subscribeSessions, close, t }) {
			const [data, setData] = (0, react.useState)({
				services: [],
				file: ""
			});
			const [loading, setLoading] = (0, react.useState)(true);
			const [loaded, setLoaded] = (0, react.useState)(false);
			const [pending, setPending] = (0, react.useState)(null);
			const [error, setError] = (0, react.useState)("");
			const [actionError, setActionError] = (0, react.useState)("");
			const [sessionError, setSessionError] = (0, react.useState)("");
			/**
			* The settled outcome of the last stop, remove or claim, reported in the host's
			* floating banner: the service tree can be long, so a line under it scrolls out
			* of view exactly when the reader wants the answer. `seq` restarts the hold
			* when the same outcome is reported again.
			*/
			const [notice, setNotice] = (0, react.useState)(null);
			const noticeSeq = (0, react.useRef)(0);
			const reportNotice = (text) => {
				noticeSeq.current += 1;
				setNotice({
					text,
					seq: noticeSeq.current
				});
			};
			const [claimError, setClaimError] = (0, react.useState)(null);
			const [showEnded, setShowEnded] = (0, react.useState)(false);
			const [action, setAction] = (0, react.useState)(null);
			const [stoppingAll, setStoppingAll] = (0, react.useState)(false);
			const [removing, setRemoving] = (0, react.useState)(null);
			const [stoppingLegacy, setStoppingLegacy] = (0, react.useState)(false);
			const [adopting, setAdopting] = (0, react.useState)(false);
			const [adoptRows, setAdoptRows] = (0, react.useState)([]);
			const [adoptLoading, setAdoptLoading] = (0, react.useState)(false);
			const [adoptError, setAdoptError] = (0, react.useState)("");
			const mounted = (0, react.useRef)(false);
			const generation = (0, react.useRef)(0);
			const busy = pending !== null;
			const readTitles = (0, react.useCallback)(() => sessionTitles?.() ?? noTitles$1, [sessionTitles]);
			const watchSessions = (0, react.useCallback)((notify) => subscribeSessions?.(notify) ?? noSubscription$1, [subscribeSessions]);
			const titles = (0, react.useSyncExternalStore)(watchSessions, readTitles, readTitles);
			const refresh = (0, react.useCallback)(async () => {
				const revision = ++generation.current;
				setLoading(true);
				try {
					const next = await list();
					if (!mounted.current || revision !== generation.current) return;
					setData(next);
					setLoaded(true);
					setError("");
				} catch (err) {
					if (mounted.current && revision === generation.current) setError(message(err));
				} finally {
					if (mounted.current && revision === generation.current) setLoading(false);
				}
			}, [list]);
			(0, react.useEffect)(() => {
				mounted.current = true;
				refresh();
				return () => {
					mounted.current = false;
					generation.current++;
				};
			}, [refresh]);
			const groups = groupServices(data.services, { includeEnded: showEnded });
			const running = groups.reduce((count, group) => count + group.count, 0);
			const ended = groups.reduce((count, group) => count + group.ended, 0);
			const runningServices = data.services.filter((service) => service.status === "running");
			const legacyServices = runningServices.filter((service) => service.legacy);
			const stopGroups = stopTargetGroups(runningServices, t("unassignedWorkspace"));
			const legacyGroups = stopGroups.map((group) => ({
				...group,
				services: group.services.filter((service) => service.legacy)
			})).filter((group) => group.services.length > 0);
			const now = Date.now();
			const trackedAt = (createdAt) => {
				const at = Date.parse(createdAt);
				if (!Number.isFinite(at)) return "";
				const { unit, n } = (0, _deepseek_ai_dsh_client_ui_primitives.relativeTime)(at, now);
				return t("trackedFor", { time: t(TIME_KEYS[unit], { count: n }) });
			};
			const confirm = async () => {
				if (!action || busy) return;
				const target = action;
				setPending({
					kind: "stop",
					id: target.id
				});
				setActionError("");
				setNotice(null);
				try {
					const result = await stop({
						ids: [target.id],
						force: true
					});
					if (!mounted.current) return;
					const failure = result.results.find((row) => !row.ok);
					await refresh();
					if (!mounted.current) return;
					if (failure) {
						setActionError(`${target.name}: ${failure.message}`);
						return;
					}
					setAction(null);
					reportNotice(t("stoppedOne"));
				} catch (err) {
					if (mounted.current) setActionError(message(err));
				} finally {
					if (mounted.current) setPending(null);
				}
			};
			const confirmAll = async () => {
				if (busy) return;
				const targets = runningServices;
				if (!targets.length) {
					setStoppingAll(false);
					return;
				}
				const names = new Map(targets.map((service) => [service.record.id, service.record.name]));
				setPending({ kind: "stopAll" });
				setActionError("");
				setNotice(null);
				try {
					const failures = (await stop({
						ids: targets.map((service) => service.record.id),
						force: true
					})).results.filter((row) => !row.ok);
					await refresh();
					if (!mounted.current) return;
					if (failures.length) {
						setActionError(`${t("stopAllFailed", { count: failures.length })}: ${describeFailures(failures, names)}`);
						return;
					}
					setStoppingAll(false);
					reportNotice(t("stoppedAll"));
				} catch (err) {
					if (mounted.current) setActionError(message(err));
				} finally {
					if (mounted.current) setPending(null);
				}
			};
			const jump = (session) => {
				if (!openSession) return;
				setSessionError("");
				try {
					openSession(session);
					close?.();
				} catch (err) {
					if (mounted.current) setSessionError(`${t("openSessionFailed")}: ${message(err)}`);
				}
			};
			/** Stop every running service that predates this Harness run, after explicit confirmation. */
			const confirmLegacy = async () => {
				if (busy) return;
				const targets = legacyServices;
				if (!targets.length) {
					setStoppingLegacy(false);
					return;
				}
				const names = new Map(targets.map((service) => [service.record.id, service.record.name]));
				setPending({ kind: "stopLegacy" });
				setActionError("");
				setNotice(null);
				try {
					const failures = (await stop({
						ids: targets.map((service) => service.record.id),
						force: true
					})).results.filter((row) => !row.ok);
					await refresh();
					if (!mounted.current) return;
					if (failures.length) {
						setActionError(`${t("stopLegacyFailed", { count: failures.length })}: ${describeFailures(failures, names)}`);
						return;
					}
					setStoppingLegacy(false);
					reportNotice(t("stoppedLegacy"));
				} catch (err) {
					if (mounted.current) setActionError(message(err));
				} finally {
					if (mounted.current) setPending(null);
				}
			};
			/** Drop one record without touching its resource. */
			const confirmRemove = async () => {
				if (!removing || busy) return;
				const target = removing;
				setPending({
					kind: "remove",
					id: target.id
				});
				setActionError("");
				setNotice(null);
				try {
					const failures = (await remove({ ids: [target.id] })).results.filter((row) => !row.ok);
					await refresh();
					if (!mounted.current) return;
					if (failures.length) {
						setActionError(`${t("removeRecordFailed", { count: failures.length })}: ${describeFailures(failures, /* @__PURE__ */ new Map([[target.id, target.name]]))}`);
						return;
					}
					setRemoving(null);
					reportNotice(t("removedOne"));
				} catch (err) {
					if (mounted.current) setActionError(message(err));
				} finally {
					if (mounted.current) setPending(null);
				}
			};
			const scanCandidates = (0, react.useCallback)(async () => {
				setAdoptLoading(true);
				setAdoptError("");
				try {
					const result = await candidates();
					if (!mounted.current) return;
					setAdoptRows(result.candidates);
					if (result.warnings?.length) setAdoptError(result.warnings.join("; "));
				} catch (err) {
					if (mounted.current) {
						setAdoptRows([]);
						setAdoptError(message(err));
					}
				} finally {
					if (mounted.current) setAdoptLoading(false);
				}
			}, [candidates]);
			const openAdopt = () => {
				setActionError("");
				setClaimError(null);
				setAdopting(true);
				scanCandidates();
			};
			/** Adopt one listening process; only the process itself is followed, never its children. */
			const claimOne = async (candidate) => {
				const key = `${candidate.pid}:${candidate.port}`;
				setPending({
					kind: "claim",
					id: key
				});
				setAdoptError("");
				setClaimError(null);
				setNotice(null);
				try {
					await claim({
						kind: "process",
						name: `${candidate.name} (:${candidate.port})`.slice(0, 512),
						pid: candidate.pid,
						tree: false
					});
					if (!mounted.current) return;
					setAdoptRows((rows) => rows.filter((row) => row.pid !== candidate.pid || row.port !== candidate.port));
					reportNotice(t("claimedOne", { name: candidate.name }));
					await refresh();
				} catch (err) {
					if (mounted.current) setClaimError({
						key,
						message: message(err)
					});
				} finally {
					if (mounted.current) setPending(null);
				}
			};
			const claimKey = (candidate) => `${candidate.pid}:${candidate.port}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: ServiceSection_module_css_default.section,
				"aria-label": t("title"),
				"aria-busy": loading || busy,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: ServiceSection_module_css_default.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.heading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h2", { children: [
								t("title"),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
									tone: "neutral",
									children: running
								}),
								showEnded && ended > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
									tone: "quiet",
									children: [
										t("ended"),
										" ",
										ended
									]
								}),
								legacyServices.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: ServiceSection_module_css_default.legacyTotal,
									title: t("legacyTitle"),
									children: [
										t("legacy"),
										" ",
										legacyServices.length
									]
								})
							] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.hint,
								children: t("hint")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.controls,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: ServiceSection_module_css_default.toggle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: showEnded,
										disabled: busy,
										onChange: (event) => {
											setShowEnded(event.target.checked);
										}
									}), t("showEnded")]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "ghost",
									size: "sm",
									disabled: loading || busy,
									onClick: () => {
										refresh();
									},
									children: loading ? t("refreshing") : t("refresh")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "ghost",
									size: "sm",
									disabled: loading || busy,
									onClick: openAdopt,
									children: t("adopt")
								}),
								legacyServices.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									size: "sm",
									disabled: loading || busy,
									onClick: () => {
										setActionError("");
										setStoppingLegacy(true);
									},
									children: t("stopLegacy")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									size: "sm",
									disabled: loading || busy || !running,
									onClick: () => {
										setActionError("");
										setStoppingAll(true);
									},
									children: t("stopAll")
								})
							]
						})]
					}),
					loaded && error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: ServiceSection_module_css_default.error,
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("error"),
							": ",
							error,
							" ",
							t("staleHint")
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							size: "sm",
							variant: "outline",
							disabled: loading || busy,
							onClick: () => {
								refresh();
							},
							children: t("retry")
						})]
					}),
					sessionError && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: ServiceSection_module_css_default.error,
						role: "alert",
						children: sessionError
					}),
					data.warnings?.map((warning) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: ServiceSection_module_css_default.error,
						role: "alert",
						children: [
							t("discoveryWarning"),
							": ",
							warning
						]
					}, warning)),
					!loaded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: ServiceSection_module_css_default.empty,
						children: loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: ServiceSection_module_css_default.hint,
							role: "status",
							children: t("refreshing")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("loadFailed") }),
							error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.error,
								role: "alert",
								children: error
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								variant: "outline",
								className: ServiceSection_module_css_default.emptyAction,
								disabled: loading || busy,
								onClick: () => {
									refresh();
								},
								children: t("retry")
							})
						] })
					}) : !groups.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ServiceSection_module_css_default.empty,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, {
								state: "idle",
								size: 10
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("empty") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("emptyHint") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								variant: "outline",
								className: ServiceSection_module_css_default.emptyAction,
								disabled: loading || busy,
								onClick: openAdopt,
								children: t("emptyAction")
							})
						]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: ServiceSection_module_css_default.workspaces,
						"aria-label": t("workspace"),
						children: groups.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
							className: ServiceSection_module_css_default.workspace,
							open: true,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
								title: group.project,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ServiceSection_module_css_default.groupLabel,
									children: projectLabel(group.project, t("unassignedWorkspace"))
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ServiceSection_module_css_default.count,
									children: group.count
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: ServiceSection_module_css_default.sessions,
								"aria-label": t("session"),
								children: group.sessions.map((session) => {
									const target = sessionTargetId(session.session);
									return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
										className: ServiceSection_module_css_default.session,
										open: true,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
											title: session.session,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: ServiceSection_module_css_default.groupLabel,
													children: sessionLabel(session.session, titles.get(session.session), t("session"), t("unassignedSession"))
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: ServiceSection_module_css_default.count,
													children: [session.running, showEnded && session.ended > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: ServiceSection_module_css_default.countEnded,
														title: t("ended"),
														children: ["+", session.ended]
													})]
												}),
												target && openSession && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: ServiceSection_module_css_default.jump,
													onClick: (event) => {
														event.preventDefault();
														event.stopPropagation();
														jump(target);
													},
													children: t("openSession")
												})
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
											className: ServiceSection_module_css_default.services,
											"aria-label": t("services"),
											children: session.services.map(({ record, status, detail, legacy }) => {
												const identity = record.kind === "process" ? String(record.pid) : record.kind === "container" ? `${record.context} · ${record.containerId}` : record.jobId;
												return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
													className: ServiceSection_module_css_default.service,
													"data-status": status,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, {
															state: STATUS_DOT[status],
															size: 8
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: ServiceSection_module_css_default.info,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
																title: record.name,
																children: record.name
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																className: ServiceSection_module_css_default.metaLine,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																	className: ServiceSection_module_css_default.meta,
																	title: status === "running" ? identity : detail || identity,
																	children: [
																		t(record.kind),
																		" · ",
																		record.kind === "process" ? `PID ${record.pid}` : record.kind === "container" ? record.containerId.slice(0, 12) : record.jobId,
																		record.url && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
																			className: ServiceSection_module_css_default.url,
																			href: record.url,
																			target: "_blank",
																			rel: "noopener noreferrer",
																			title: record.url,
																			children: record.url
																		})] })
																	]
																}), legacy && status === "running" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: ServiceSection_module_css_default.legacy,
																	title: t("legacyTitle"),
																	children: t("legacy")
																})]
															})]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: ServiceSection_module_css_default.when,
															title: record.createdAt,
															children: trackedAt(record.createdAt)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: ServiceSection_module_css_default.status,
															title: detail || void 0,
															children: t(status)
														}),
														status === "running" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
															variant: "outline",
															size: "sm",
															disabled: busy || loading,
															onClick: () => {
																setActionError("");
																setAction(record);
															},
															children: t("forceStop")
														}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
															variant: "ghost",
															size: "sm",
															disabled: busy || loading,
															onClick: () => {
																setActionError("");
																setRemoving(record);
															},
															children: t("removeRecord")
														})
													]
												}, record.id);
											})
										})]
									}) }, session.session);
								})
							})]
						}) }, group.project))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: action !== null,
						onClose: () => {
							if (!busy) setAction(null);
						},
						title: t("forceStop"),
						closeLabel: t("close"),
						description: t("forceStopHint"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.actions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: busy,
								onClick: () => setAction(null),
								"data-modal-autofocus": true,
								children: t("cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy,
								onClick: () => {
									confirm();
								},
								children: pending?.kind === "stop" ? t("busy") : t("forceStop")
							})]
						}),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.target,
								children: action?.name
							}),
							pending?.kind === "stop" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.busy,
								role: "status",
								children: t("busy")
							}),
							actionError && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: ServiceSection_module_css_default.error,
								role: "alert",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									actionError,
									" ",
									t("dialogRetryHint")
								] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									size: "sm",
									variant: "outline",
									disabled: busy,
									onClick: () => {
										confirm();
									},
									children: t("retry")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: stoppingAll,
						onClose: () => {
							if (!busy) setStoppingAll(false);
						},
						title: t("stopAll"),
						closeLabel: t("close"),
						description: t("stopAllHint", { count: running }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.actions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: busy,
								onClick: () => setStoppingAll(false),
								"data-modal-autofocus": true,
								children: t("cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy,
								onClick: () => {
									confirmAll();
								},
								children: pending?.kind === "stopAll" ? t("busy") : t("stopAll")
							})]
						}),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StopTargets, {
							groups: stopGroups,
							total: t("stopTargetsTotal", {
								count: runningServices.length,
								workspaces: stopGroups.length
							}),
							forceHint: t("stopTargetsForceHint"),
							t
						}), actionError && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: ServiceSection_module_css_default.error,
							role: "alert",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								actionError,
								" ",
								t("dialogRetryHint")
							] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								variant: "outline",
								disabled: busy,
								onClick: () => {
									confirmAll();
								},
								children: t("retry")
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: stoppingLegacy,
						onClose: () => {
							if (!busy) setStoppingLegacy(false);
						},
						title: t("stopLegacy"),
						closeLabel: t("close"),
						description: t("stopLegacyHint", { count: legacyServices.length }),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.actions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: busy,
								onClick: () => setStoppingLegacy(false),
								"data-modal-autofocus": true,
								children: t("cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy,
								onClick: () => {
									confirmLegacy();
								},
								children: pending?.kind === "stopLegacy" ? t("busy") : t("stopLegacy")
							})]
						}),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StopTargets, {
							groups: legacyGroups,
							total: t("stopTargetsTotal", {
								count: legacyServices.length,
								workspaces: legacyGroups.length
							}),
							forceHint: t("stopTargetsForceHint"),
							t
						}), actionError && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: ServiceSection_module_css_default.error,
							role: "alert",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								actionError,
								" ",
								t("dialogRetryHint")
							] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								size: "sm",
								variant: "outline",
								disabled: busy,
								onClick: () => {
									confirmLegacy();
								},
								children: t("retry")
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: removing !== null,
						onClose: () => {
							if (!busy) setRemoving(null);
						},
						title: t("removeRecord"),
						closeLabel: t("close"),
						description: t("removeRecordHint"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.actions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: busy,
								onClick: () => setRemoving(null),
								"data-modal-autofocus": true,
								children: t("cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy,
								onClick: () => {
									confirmRemove();
								},
								children: pending?.kind === "remove" ? t("removing") : t("removeRecord")
							})]
						}),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.target,
								children: removing?.name
							}),
							pending?.kind === "remove" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: ServiceSection_module_css_default.busy,
								role: "status",
								children: t("removing")
							}),
							actionError && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: ServiceSection_module_css_default.error,
								role: "alert",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									actionError,
									" ",
									t("dialogRetryHint")
								] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									size: "sm",
									variant: "outline",
									disabled: busy,
									onClick: () => {
										confirmRemove();
									},
									children: t("retry")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: adopting,
						onClose: () => {
							if (!adoptLoading && !busy) setAdopting(false);
						},
						title: t("adoptTitle"),
						closeLabel: t("close"),
						description: t("adoptHint"),
						footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ServiceSection_module_css_default.actions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "ghost",
								size: "sm",
								disabled: adoptLoading || busy,
								onClick: () => {
									scanCandidates();
								},
								children: adoptLoading ? t("adoptScanned") : t("refresh")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: adoptLoading || busy,
								onClick: () => setAdopting(false),
								"data-modal-autofocus": true,
								children: t("close")
							})]
						}),
						children: [adoptError && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: ServiceSection_module_css_default.error,
							role: "alert",
							children: adoptError
						}), !adoptRows.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: ServiceSection_module_css_default.target,
							children: adoptLoading ? t("adoptScanned") : t("adoptEmpty")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: ServiceSection_module_css_default.candidates,
							children: adoptRows.map((candidate) => {
								const key = claimKey(candidate);
								const failing = claimError?.key === key;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
									className: ServiceSection_module_css_default.candidate,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: ServiceSection_module_css_default.info,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
												title: candidate.name,
												children: candidate.name
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: ServiceSection_module_css_default.meta,
												children: [
													candidate.protocol,
													" · ",
													candidate.address,
													" · PID ",
													candidate.pid
												]
											})]
										}),
										pending?.kind === "claim" && pending.id === key && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: ServiceSection_module_css_default.busy,
											role: "status",
											children: t("claiming")
										}),
										failing && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: ServiceSection_module_css_default.error,
											role: "alert",
											children: claimError.message
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "outline",
											size: "sm",
											disabled: adoptLoading || busy,
											onClick: () => {
												claimOne(candidate);
											},
											children: failing ? t("retry") : t("adoptOne")
										})
									]
								}, key);
							})
						})]
					}),
					notice !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
						text: notice.text,
						tone: "success",
						onDone: () => {
							setNotice((current) => current?.seq === notice.seq ? null : current);
						}
					}, notice.seq)
				]
			});
		}
		//#endregion
		//#region src/client/index.ts
		const noTitles = /* @__PURE__ */ new Map();
		const noSubscription = () => {};
		async function unwrap(call) {
			const result = await call;
			if (!result.ok) throw new Error(result.error.message);
			return result.value;
		}
		const inject = [
			"slots",
			"locale",
			"remote"
		];
		async function apply(ctx) {
			const off = await ctx.remote.$mount(TYPERT_REMOTE);
			ctx.effect(() => () => off(), "service-manager: remote mount");
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "service-manager: dictionaries");
			const t = ctx.locale.bind(NS);
			const remote = () => {
				const service = ctx.get(`remote.${REMOTE_NAMESPACE}`);
				if (!service) throw new Error("serviceManager namespace is not mounted");
				return service;
			};
			const sessions = () => ctx.get("sessions");
			let titles;
			const sessionTitles = () => {
				const snapshot = sessions()?.list?.getSnapshot();
				if (!snapshot) return noTitles;
				if (titles?.snapshot !== snapshot) {
					const value = /* @__PURE__ */ new Map();
					for (const [id, row] of Object.entries(snapshot.byId ?? {})) {
						const name = row?.displayTitle?.trim();
						if (name) value.set(id, name);
					}
					titles = {
						snapshot,
						value
					};
				}
				return titles.value;
			};
			const face = {
				list: () => unwrap(remote().listServices({})),
				stop: (request) => unwrap(remote().stopServices(request)),
				remove: (request) => unwrap(remote().removeServices(request)),
				candidates: () => unwrap(remote().listCandidates({})),
				claim: (request) => unwrap(remote().registerService(request)),
				openSession: (session) => {
					const workspace = ctx.get("uiWorkspace");
					if (typeof workspace?.openSession !== "function") throw new Error("session navigation is unavailable");
					workspace.openSession(session);
				},
				sessionTitles,
				subscribeSessions: (listener) => sessions()?.list?.subscribe(listener) ?? noSubscription
			};
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "service-manager",
				order: 15.5,
				label: () => t("nav"),
				locale: NS,
				inject: () => face
			}, ServiceSection));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
