import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { MatTabsModule } from '@angular/material/tabs';

@Component({
    selector: 'event-table',
    templateUrl: 'event-table.html',
    styleUrl: 'event-table.scss',
    imports: [MatTabsModule, CommonModule,]
})
export class eventTable {

    weeks: any[] = [
        {
            id: 1,
            day: 'Monday',
            date: '2025 - 12 - 1'
        },
        {
            id: 2,
            day: 'Tuesday',
            date: '2025 - 12 - 2'
        },
        {
            id: 3,
            day: 'Wednesday',
            date: '2025 - 12 - 3'
        },
        {
            id: 4,
            day: 'Thursday',
            date: '2025 - 12 - 4'
        },
        {
            id: 5,
            day: 'Friday',
            date: '2025 - 12 - 5'
        },
        {
            id: 6,
            day: 'Saturday',
            date: '2025 - 12 - 6'
        },
        {
            id: 7,
            day: 'Monday',
            date: '2025 - 12 - 7'
        },

    ]

    vanues: any[] = [
        {
            id: 1,

        },
        {
            id: 2,
        },
        {
            id: 3,
        },
        {
            id: 4,
        },

    ]
    times: any[] = [
        { id: 1, value: '9.00' },
        { id: 2, value: '9.15' },
        { id: 3, value: '9.30' },
        { id: 4, value: '9.45' },
        { id: 5, value: '10.00' },
        { id: 6, value: '10.15' },
        { id: 7, value: '10.30' },
        { id: 8, value: '10.45' },
        { id: 9, value: '11.00' }
    ]

    events: any[] = [
        {
            id: 1,
            name: 'Event 1',
            startTime: '9.00',
            endTime: '9.30',
            vanuefrom: 1,
            vanueTo: 1
        },
        {
            id: 2,
            name: 'Event 2',
            startTime: '10.00',
            endTime: '10.30',
            vanuefrom: 1,
            vanueTo: 2
        },
        {
            id: 3,
            name: 'Event 3',
            startTime: '9.45',
            endTime: '11.00',
            vanuefrom: 3,
            vanueTo: 3
        },

    ]

    getTimeId(timeValue: any) {
        return this.times.find(x => x.value == timeValue).id
    }

}