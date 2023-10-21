import {BaseInterface} from "@/store/index";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {OrderModel} from "@/data/models/order.model";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";
import {UpdateOrderDto} from "@/data/dto/orders/update-order.dto";
import {OrdersRepository} from "@/data/repositories/orders.repository";

interface OrdersStoreState extends BaseInterface {
    orders: OrderModel[]
    selectedOrders: OrderModel[]

    isCreateModelActive: boolean

    previewOrderModel?: OrderModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: OrderModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateOrdersSelection: (lead: OrderModel) => void

    fetchOrders: () => void
    destroyOrders: () => void
    createOrder: (dto: CreateOrderDto) => void
    updateOrder: (dto: UpdateOrderDto) => void
    searchOrders: (value: string) => void
}

export const useOrdersStore = create(
    persist<OrdersStoreState>(
        (set, get, store) => ({
            orders: [],
            selectedOrders: [],
            offerComments: [],

            isCreateModelActive: false,

            isPreviewModalActive: false,

            isConfirmDeleteActive: false,

            isFetching: false,
            isBatching: false,
            isLastBatch: false,
            batchSize: 20,

            messages: [],
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            onCreate: () => set({
                isCreateModelActive: true
            }),
            dismissCreate: () => set({
                isCreateModelActive: false
            }),
            onShowPreview: (value) => set({
                isPreviewModalActive: true,
                previewOrderModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewOrderModel: undefined,
            }),
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateOrdersSelection: (lead) => {
                const isInclude = get().selectedOrders.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedOrders.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedOrders]
                set({
                    selectedOrders: isInclude ? exclude : include
                })
            },

            fetchOrders: async () => {
                set({ isFetching: true })
                try {
                    const res = await OrdersRepository.fetchOrders({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        orders: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyOrders: async () => {
                try {
                    await OrdersRepository.destroyOrders(get().selectedOrders.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        orders: get().orders.filter(i => get().selectedOrders.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedOrders: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createOrder: async (dto) => {
                try {
                    const res = await OrdersRepository.createOrder(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        orders: [res, ...get().orders],
                        isCreateModelActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            searchOrders: async (value: string) => {
            },
            updateOrder: async (dto) => {
                try {
                    const res = await OrdersRepository.updateOrder(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        orders: get().orders.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewOrderModel: undefined,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            }
        }),
        {
            name: 'useOrdersStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)