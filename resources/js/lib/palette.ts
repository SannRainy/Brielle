export const palette = {
    ink: '#20211d',
    paper: '#f4f1e9',
    canvas: '#ece9e1',
    panel: '#faf7ef',
    cream: '#e9e2d4',
    line: '#d8d0c2',
    muted: '#8a867c',
    rust: '#a55234',
    rustSoft: '#f0dfd7',
    info: '#8ba4b0',
    infoSoft: '#dfeaf0',
    success: '#65736c',
    successSoft: '#e1e7e2',
    warning: '#a78452',
    warningSoft: '#eee7d8',
    danger: '#8f3f32',
    dangerSoft: '#f1ded9',
} as const;

export const statusColors = [palette.info, palette.rust, palette.success, palette.muted] as const;
export const priorityColors = [palette.info, palette.warning, palette.rust, palette.danger] as const;
